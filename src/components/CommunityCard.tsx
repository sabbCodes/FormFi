import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Typography, Button, Box } from "@mui/material";

export type CommunityCardType = {
  className?: string;
  communityCardTitle?: string;
  communityCardButton?: string;

  /** Style props */
  communityCardPadding?: CSSProperties["padding"];
};

const CommunityCard = ({
  className = "",
  communityCardPadding,
  communityCardTitle,
  communityCardButton,
}: CommunityCardType) => {
  const communityCardStyle: CSSProperties = useMemo(() => {
    return {
      padding: communityCardPadding,
    };
  }, [communityCardPadding]);

  return (
    <Box
      className={`h-[275px] w-[503px] rounded-2xl bg-[#f1f1f1] border-primary-color border-solid border-[0.3px] box-border overflow-hidden shrink-0 flex items-start pt-[63px] pb-[65px] pl-[99px] pr-[98px] max-w-full text-left text-4xl text-background-color font-['SF_Pro'] mq800:pl-[49px] mq800:pr-[49px] mq800:box-border mq450:pl-5 mq450:pr-5 mq450:box-border ${className}`}
      style={communityCardStyle}
    >
      <Box className="flex flex-col items-start gap-4">
        <Typography
          className="m-0! self-stretch relative mq800:text-[29px] mq450:text-[22px]"
          variant="inherit"
          variantMapping={{ inherit: "h2" }}
          sx={{ fontWeight: "500" }}
        >
          {communityCardTitle}
        </Typography>
        <Box className="flex flex-col items-start gap-4 text-xs">
          <div className="self-stretch relative font-light">
            <Typography className="m-0!" variant="inherit">
              Stay up to date with the latest about FormFi.
            </Typography>
            <Typography className="m-0!" variant="inherit">
              Learn about the initiatives and more.
            </Typography>
          </div>
          <div className="flex items-center justify-between w-[120%]">
            <Button
              disableElevation
              variant="contained"
              sx={{
                display: "flex",
                width: "146px",
                padding: "10px 18px",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                borderRadius: "8px",
                background: "#1A73EB",
                textTransform: "none",
                color: "#fff",
                fontSize: "14px",
                whiteSpace: "nowrap",
                "&:hover": {
                  background: "#1565c0",
                },
              }}
            >
              {communityCardButton}
            </Button>
            {communityCardTitle?.includes("Twitter") && (
              <img
                src="/Vector 681.png"
                alt="X"
                className="w-10 h-10 object-contain"
              />
            )}
            {communityCardTitle?.includes("Discord") && (
              <img
                src="/Vector-680.svg"
                alt="Discord"
                className="w-10 h-10 object-contain"
              />
            )}
          </div>
        </Box>
      </Box>
    </Box>
  );
};

export default CommunityCard as FunctionComponent<CommunityCardType>;
