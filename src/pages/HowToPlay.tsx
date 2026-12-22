import { Box, Container, Stack, Typography } from "@mui/material";
import Panel from "../components/Panel";
import StyledOverlayScrollbarsComponent from "../components/StyledOverlayScrollbarsComponent";
import Button from "../components/Button";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useIsMobileLandscape } from "../utils";
import { useAtomValue } from "jotai";
import { vhAtom } from "../states";
import SendButton from "../components/SendButton";
import Block from "../components/Block";
import Score from "../components/Score";

const HowToPlay = () => {
  const navigate = useNavigate();
  const isMobileLandscape = useIsMobileLandscape();

  const vh = useAtomValue(vhAtom);

  // 메뉴로 돌아가기 버튼 클릭
  const handleBackToMenuButtonClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  return (
    <Container maxWidth="md">
      <Stack
        height={`${vh * 100}px`}
        paddingY={{
          xs: isMobileLandscape ? 2 : 4,
          md: isMobileLandscape ? 2 : 10,
        }}
        paddingBottom={{
          xs: isMobileLandscape ? 7 : 10,
        }}
      >
        <Panel
          backgroundColor="#d1fec1"
          height="100%"
          padding={2}
          position="relative"
        >
          {/* 하단 그라데이션 장식 */}
          <Box
            position="absolute"
            bottom={0}
            left={0}
            width="100%"
            height="72px"
            sx={{
              background:
                "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, #d1fec1 90%)",
            }}
            zIndex={1}
          />

          {/* 플레이 방법 */}
          <StyledOverlayScrollbarsComponent defer>
            <Stack
              paddingRight={2}
              paddingY={{
                xs: 0,
                md: 6,
              }}
              paddingBottom={{
                xs: 6,
              }}
              gap={4}
            >
              {/* 헤더 */}
              <Typography variant="h4" textAlign="center">
                Welcome to FICSIT Productive Packer!
              </Typography>
              <Typography variant="subtitle1">
                You are a lucky FICSIT employee who has been given the opportunity
                to work as one of our esteemed Package Filling Engineers.
                Congratulations!
              </Typography>
              <Typography variant="subtitle1">
                A Package Filling Engineer must send as many well-packed packages
                as possible within the allotted time.
              </Typography>

              {/* 플레이 방법 */}
              <Typography variant="h4" textAlign="center">
                How to Play
              </Typography>

              {/* Blocks */}
              <Stack direction="row" justifyContent="center">
                {[3, 19, 14].map((blockId, index) => (
                  <Box key={`block-container-${index}`} height={120}>
                    <Block
                      id={`block-${index}`}
                      blockId={blockId}
                      displayScore={false}
                      width="100%"
                      height="100%"
                    />
                  </Box>
                ))}
              </Stack>
              <Typography variant="h4" textAlign="center">
                Blocks
              </Typography>
              <Typography variant="subtitle1">
                Place blocks on the board to start filling the package. Every
                block you place adds to your package points. The number in the
                bottom right of each block shows how many points it gives.
              </Typography>

              {/* 채우기 보너스 */}
              <Stack alignItems="center">
                <Stack
                  alignItems="center"
                  padding={isMobileLandscape ? "0 32px" : "2px 64px"}
                  borderRadius="50px"
                  bgcolor="rgba(0, 0, 0, 0.2)"
                >
                  <Score variant="bonus" score={1} />
                </Stack>
              </Stack>
              <Typography variant="h4" textAlign="center">
                Filling Bonus
              </Typography>
              <Typography variant="subtitle1">
                The fuller the package, the bigger the Filling Bonus! When you send
                the package, the Filling Bonus is applied as a multiplier to your
                package points.
              </Typography>

              {/* 패키지 보내기 */}
              <Stack
                width="50%"
                minWidth="160px"
                alignSelf="center"
                position="relative"
              >
                <SendButton />

                {/* 클릭 막기용 커버 */}
                <Box
                  position="absolute"
                  width="100%"
                  height="100%"
                  top={0}
                  left={0}
                  zIndex={2}
                />
              </Stack>
              <Typography variant="h4" textAlign="center">
                Send Package
              </Typography>
              <Typography variant="subtitle1">
                When nothing more fits in the package, press the Send button in
                the bottom right. The Filling Bonus is then multiplied with your
                package points and added to your total score.
              </Typography>
              <Typography variant="subtitle1">
                You can send as many packages as you like during the allotted time!
              </Typography>

              {/* TODO: implement bonus tiles */}
              {/* Bonus Tile
              <Box height="50px" />
              <Typography variant="h4" textAlign="center">
                Bonus Tile
              </Typography>
              <Typography variant="subtitle1">
                Occasionally a bonus tile appears on the package. Drop a block
                on it before it disappears and that block earns 4x its normal
                points!
              </Typography> */}
            </Stack>
          </StyledOverlayScrollbarsComponent>

          {/* 메뉴로 돌아가기 버튼 */}
          <Box
            position="absolute"
            bottom={0}
            left="50%"
            zIndex={1}
            sx={{
              transform: "translate(-50%, 50%)",
            }}
          >
            <Button onClick={handleBackToMenuButtonClick}>
              <Typography variant="h4" color="white">
                Back to Menu
              </Typography>
            </Button>
          </Box>
        </Panel>
      </Stack>
    </Container>
  );
};

export default HowToPlay;
