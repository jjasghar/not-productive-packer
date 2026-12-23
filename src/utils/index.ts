import { useEffect, useState } from "react";
import BlockData from "../assets/blocks.json";
import {
  LEVEL_COUNT,
  LeaderBoard,
  type BoardInfo,
  type LeaderBoardData,
} from "../states";

/**
 * 숫자 혹은 문자열 형태의 값을 px 단위로 변환하는 함수
 * @param value px로 변환할 값
 * @returns px 단위로 변환된 문자열
 */
export const calculatePixel = (value: number | string) => {
  if (typeof value === "number") {
    return `${value * 8}px`;
  }
  return value;
};

/**
 * 현재 화면이 모바일 환경에서 가로 모드인지 여부를 반환하는 훅
 * @returns 현재 화면이 모바일 환경에서 가로 모드인지 여부
 */
export const useIsMobileLandscape = () => {
  const [isMobileLandscape, setIsMobileLandscape] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileLandscape(
        window.innerHeight < window.innerWidth * 0.6 && window.innerWidth < 1200
      );
    };

    handleResize(); // 초기 상태 설정
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return isMobileLandscape;
};

/**
 * 랜덤 블록 ID를 반환하는 함수
 * @returns 랜덤 블록 ID
 */
export const getRandBlockId = () => {
  const blockIds = BlockData.map((block) => block.id);
  const randomIndex = Math.floor(Math.random() * blockIds.length);

  return blockIds[randomIndex];
};

/**
 * 랜덤 보드를 생성하는 함수 (9x9, 좌우 대칭, 고립된 칸 없음)
 * @returns 랜덤 보드 데이터
 */
export const generateRandomBoard = (): BoardInfo => {
  const size = 9;
  const half = Math.ceil(size / 2);

  for (;;) {
    const bolted = Array.from({ length: size }, () =>
      Array<boolean>(size).fill(false)
    );
    const density = 0.12 + Math.random() * 0.2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < half; x++) {
        if (Math.random() < density) {
          bolted[y][x] = true;
          bolted[y][size - 1 - x] = true;
        }
      }
    }

    // 가장 큰 빈 영역만 남기고 나머지는 볼트로 채움
    const region = Array.from({ length: size }, () =>
      Array<number>(size).fill(-1)
    );
    const sizes: number[] = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (bolted[y][x] || region[y][x] !== -1) continue;
        const id = sizes.length;
        let count = 0;
        const stack = [[x, y]];
        region[y][x] = id;
        while (stack.length) {
          const [cx, cy] = stack.pop()!;
          count++;
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (
              nx >= 0 &&
              ny >= 0 &&
              nx < size &&
              ny < size &&
              !bolted[ny][nx] &&
              region[ny][nx] === -1
            ) {
              region[ny][nx] = id;
              stack.push([nx, ny]);
            }
          }
        }
        sizes.push(count);
      }
    }

    const largest = sizes.indexOf(Math.max(...sizes));
    if (sizes[largest] < 45) continue;

    const boltedGrids: number[][] = [];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (region[y][x] !== largest) boltedGrids.push([x, y]);
      }
    }

    return {
      level: 0,
      grid: [size, size],
      boltedGrids,
      stars: [600, 900, 1200],
    };
  }
};

/**
 * 쿠키 설정 함수
 * @param name 쿠키 이름
 * @param value 쿠키 값
 * @param days 유효 기간 (일 단위, 기본값 365일)
 */
export const setCookie = (name: string, value: string, days = 365) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
    value
  )}; expires=${expires}; path=/; SameSite=Lax`;
};

/**
 * 쿠키 가져오기 함수
 * @param name 쿠키 이름
 * @returns 쿠키 값 또는 null
 */
export const getCookie = (name: string): string | null => {
  const nameEQ = `${encodeURIComponent(name)}=`;
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    const c = cookies[i].trim();
    if (c.indexOf(nameEQ) === 0) {
      return decodeURIComponent(c.substring(nameEQ.length));
    }
  }
  return null;
};

/**
 * 쿠키에서 점수 데이터를 가져오는 함수
 * @returns LeaderBoardData 배열
 */
export const getScoresFromCookie = (): LeaderBoardData[] => {
  const storedScores = getCookie(LeaderBoard);
  if (storedScores) {
    try {
      const parsed = JSON.parse(storedScores) as LeaderBoardData[];
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      // JSON 파싱 실패 시 기본값 반환
    }
  }
  return Array(LEVEL_COUNT).fill({
    stars: 0,
    maxScore: 0,
  });
};

/**
 * 게임 점수를 쿠키에 저장하는 함수
 * @param level 게임 레벨
 * @param score 점수
 * @param stars 별 개수
 */
export const saveScoreToCookie = (
  level?: string,
  score?: number,
  stars?: number
) => {
  const levelNum = Number(level);

  // 파라미터 검증
  if (!levelNum || isNaN(levelNum) || levelNum < 1 || levelNum > LEVEL_COUNT) {
    return;
  }
  if (score === undefined || score < 0) {
    return;
  }
  if (stars === undefined || stars < 0) {
    return;
  }

  const scores = getScoresFromCookie();
  while (scores.length < LEVEL_COUNT) {
    scores.push({ stars: 0, maxScore: 0 });
  }

  const current = scores[levelNum - 1] || { stars: 0, maxScore: 0 };
  if (score > current.maxScore) {
    scores[levelNum - 1] = {
      stars: Math.max(stars, current.stars),
      maxScore: score,
    };
    setCookie(LeaderBoard, JSON.stringify(scores));
  } else if (stars > current.stars) {
    scores[levelNum - 1] = {
      stars,
      maxScore: current.maxScore,
    };
    setCookie(LeaderBoard, JSON.stringify(scores));
  }
};

export const saveScoreToLocalStorage = saveScoreToCookie;
