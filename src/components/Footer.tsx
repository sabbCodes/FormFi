import { FunctionComponent } from "react";
import { Typography, Box, Button } from "@mui/material";

export type FooterType = {
  className?: string;
};

const Footer = ({ className = "" }: FooterType) => {
  return (
    <footer
      className={`self-stretch border-text-muted border-solid border-t-[0.3px] box-border flex items-center justify-between !pt-[35px] !pb-9 !pl-[100px] !pr-[100px] gap-5 max-w-full text-left text-xl text-background-color font-['SF_Pro'] mq1125:flex-wrap mq1125:justify-center mq1125:!pl-[50px] mq1125:!pr-[50px] mq1125:box-border mq800:gap-5 mq800:!pl-[25px] mq800:!pr-[25px] mq800:box-border ${className}`}
    >
      <Box className="w-[372px] flex flex-col items-start gap-[21px] max-w-full">
        <img
          className="w-[93px] relative max-h-full object-cover"
          loading="lazy"
          alt=""
          src="/Group-17-21@2x.png"
        />
        <Typography
          className="!m-0 self-stretch relative mq450:text-base"
          variant="inherit"
          variantMapping={{ inherit: "h3" }}
          sx={{ fontWeight: "300" }}
        >
          Copyright @2025 FormFI
        </Typography>
      </Box>
      <Box className="flex items-center gap-10 max-w-full text-lg mq1125:flex-1 mq800:gap-5 mq800:flex-wrap mq800:min-w-full">
        <Box className="flex flex-col items-start gap-3">
          <div className="w-[127px] relative font-semibold inline-block">
            Lorem Ipsum
          </div>
          <Box className="w-[97px] flex flex-col items-start gap-1.5 text-base">
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
          </Box>
        </Box>
        <Box className="flex flex-col items-start gap-3">
          <div className="w-[124px] relative font-semibold inline-block">
            Lorem Ipsum
          </div>
          <Box className="w-[97px] flex flex-col items-start gap-1.5 text-base">
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
            <div className="self-stretch relative font-light">Lorem Ipsum</div>
          </Box>
        </Box>
        <Box className="w-[155px] flex flex-col items-end gap-2.5 text-right">
          <div className="self-stretch relative font-semibold">Contact Us</div>
          <div className="self-stretch relative text-base text-left">
            Still have questions?
          </div>
          <Button
            className="!pt-2.5 !pb-2.5 !pl-[18px] !pr-[18px]"
            disableElevation
            variant="contained"
            sx={{
              textTransform: "none",
              color: "#f9fafb",
              fontSize: "18",
              background: "#1a73eb",
              borderRadius: "4px",
              "&:hover": { background: "#1a73eb" },
            }}
          >
            Get in touch
          </Button>
        </Box>
      </Box>
    </footer>
  );
};

export default Footer as FunctionComponent<FooterType>;
