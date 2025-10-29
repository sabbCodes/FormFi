import { FunctionComponent } from "react";
import { Box, Typography, Button } from "@mui/material";

export type HeroType = {
  className?: string;
};

const Hero = ({ className = "" }: HeroType) => {
  return (
    <main
      className={`!mr-[-1px] flex items-start relative max-w-full text-center text-xl text-background-color font-['SF_Pro'] ${className}`}
    >
      <Box className="h-[1265px] w-[1265px] absolute !!m-[0 important] bottom-[-443px] left-[-88px] opacity-[0.08] shrink-0">
        <img
          className="absolute top-[92.6px] left-[428.2px] w-[747.1px] h-[1419.9px]"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[428.4px] left-[92.7px] w-[1419.9px] h-[747.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[37.1px] left-[35.9px] w-[1532.3px] h-[1532.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[35.9px] left-[36px] w-[1532.3px] h-[1532.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[186.8px] left-[3.5px] w-[1597.7px] h-[1233.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[3.6px] left-[185.3px] w-[1233.6px] h-[1597.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[186.6px] left-[3.8px] w-[1597.7px] h-[1233.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[3.9px] left-[184.9px] w-[1233.6px] h-[1597.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[77px] left-[397.6px] w-[808.3px] h-[1451.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[397.7px] left-[77.1px] w-[1451.2px] h-[808.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[48.2px] left-[26.2px] w-[1551.6px] h-[1510.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[26.3px] left-[47.1px] w-[1510.1px] h-[1551.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[209.8px] left-[7.5px] w-[1589.8px] h-[1187.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[7.6px] left-[208.2px] w-[1187.7px] h-[1589.8px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[164.8px] left-[1.4px] w-[1602.6px] h-[1277.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[1.5px] left-[163.1px] w-[1277.2px] h-[1602.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[62.8px] left-[367.8px] w-[868px] h-[1479.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[367.9px] left-[62.8px] w-[1479.6px] h-[868px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[60.8px] left-[18.1px] w-[1567.9px] h-[1485px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[18.2px] left-[59.6px] w-[1485px] h-[1567.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[233.9px] left-[13px] w-[1578.9px] h-[1139.5px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[13.1px] left-[232.3px] w-[1139.5px] h-[1578.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[144.2px] left-[0.5px] w-[1604.5px] h-[1318.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[0.6px] left-[142.6px] w-[1318.3px] h-[1604.5px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[50px] left-[338.7px] w-[926px] h-[1505.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[338.9px] left-[49.9px] w-[1505.3px] h-[926px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[74.8px] left-[11.5px] w-[1581.3px] h-[1457.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[11.5px] left-[73.6px] w-[1457.1px] h-[1581.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[259.1px] left-[20px] w-[1564.9px] h-[1089.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[20.1px] left-[257.5px] w-[1089.1px] h-[1564.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[124.9px] left-[1.2px] w-[1603.2px] h-[1356.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[1.2px] left-[123.3px] w-[1356.9px] h-[1603.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[38.7px] left-[310.6px] w-[982.3px] h-[1528.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[310.7px] left-[38.5px] w-[1528.1px] h-[982.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[90.1px] left-[6.3px] w-[1591.6px] h-[1426.4px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[6.3px] left-[88.9px] w-[1426.4px] h-[1591.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[285.3px] left-[28.5px] w-[1548px] h-[1036.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[28.6px] left-[283.7px] w-[1036.7px] h-[1548px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[106.8px] left-[3.4px] w-[1599px] h-[1393px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[3.4px] left-[105.2px] w-[1393px] h-[1599px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[28.8px] left-[283.4px] w-[1036.7px] h-[1548px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[283.5px] left-[28.5px] w-[1548px] h-[1036.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[106.8px] left-[2.7px] w-[1599px] h-[1393px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[2.7px] left-[105.6px] w-[1393px] h-[1599px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[312.5px] left-[38.5px] w-[1528.1px] h-[982.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[38.6px] left-[310.9px] w-[982.3px] h-[1528.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[90.1px] left-[7px] w-[1591.6px] h-[1426.4px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[7.1px] left-[88.6px] w-[1426.4px] h-[1591.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[20.3px] left-[257.2px] w-[1089.1px] h-[1564.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[257.3px] left-[20px] w-[1564.9px] h-[1089.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[124.9px] left-[0.6px] w-[1603.2px] h-[1356.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[0.6px] left-[123.6px] w-[1356.9px] h-[1603.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[340.6px] left-[50px] w-[1505.3px] h-[926px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[50px] left-[339px] w-[926px] h-[1505.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[74.7px] left-[12.2px] w-[1581.3px] h-[1457.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[12.3px] left-[73.2px] w-[1457.1px] h-[1581.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[13.4px] left-[232px] w-[1139.5px] h-[1578.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[232.1px] left-[13px] w-[1578.9px] h-[1139.5px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[144.2px] left-[0px] w-[1604.5px] h-[1318.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[0px] left-[142.9px] w-[1318.3px] h-[1604.5px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[369.6px] left-[62.8px] w-[1479.6px] h-[868px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[62.8px] left-[368.1px] w-[868px] h-[1479.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[60.8px] left-[19px] w-[1567.9px] h-[1485px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[19px] left-[59.3px] w-[1485px] h-[1567.9px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[8px] left-[207.9px] w-[1187.7px] h-[1589.8px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[208.1px] left-[7.5px] w-[1589.8px] h-[1187.7px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[164.8px] left-[0.9px] w-[1602.6px] h-[1277.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[0.9px] left-[163.4px] w-[1277.2px] h-[1602.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[399.5px] left-[77.1px] w-[1451.2px] h-[808.3px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[77.1px] left-[397.9px] w-[808.3px] h-[1451.2px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[48.2px] left-[27.1px] w-[1551.6px] h-[1510.1px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
        <img
          className="absolute top-[27.2px] left-[46.8px] w-[1510.1px] h-[1551.6px] object-contain"
          alt=""
          src="/Background-Ellipse.svg"
        />
      </Box>
      <Box className="flex flex-col items-center gap-[72px] max-w-full z-[1] shrink-0 mq800:gap-9 mq450:gap-[18px]">
        <Box className="w-[1441px] flex items-start justify-center [row-gap:20px] max-w-full mq1350:h-auto mq1350:flex-wrap">
          <Box className="h-[476px] w-[1062px] relative max-w-full mq800:h-auto mq800:min-h-[476px]">
            <section className="absolute top-[0px] left-[386px] w-[676px] flex flex-col items-start justify-end !pt-[251.8px] !pb-[7.9px] !pl-0 !pr-0 box-border max-w-full">
              <Box className="flex items-start relative">
                <Box className="!!m-[0 important] absolute top-[-242.3px] right-[-459.6px] flex items-start z-[1] shrink-0">
                  <Box className="w-[563.1px] flex flex-col items-start !pt-[70.5px] !pb-[16.2px] !pl-[45px] !pr-[45px] box-border relative gap-[29.6px] max-w-full">
                    <img
                      className="w-full h-full absolute !!m-[0 important] right-[0.4px] bottom-[0px]"
                      alt=""
                      src="/Union.svg"
                    />
                    <Box className="h-full !!m-[0 important] absolute w-full top-[0px] right-[0px] left-[0px] flex flex-col items-start z-[1]">
                      <img
                        className="w-[562.2px] h-[324.4px] absolute !!m-[0 important] right-[0.3px] bottom-[0px] object-contain z-[1]"
                        alt=""
                        src="/Rectangle1.svg"
                      />
                      <img
                        className="w-[102px] h-[24.4px] absolute !!m-[0 important] bottom-[25.9px] left-[144.1px] object-contain z-[3]"
                        alt=""
                        src="/Vector.svg"
                      />
                      <Box className="flex flex-col items-start relative">
                        <img
                          className="w-[449.7px] h-[346.4px] absolute !!m-[0 important] right-[0.3px] bottom-[0px] object-contain"
                          alt=""
                          src="/Rectangle.svg"
                        />
                        <img
                          className="w-[112.4px] h-[151.4px] absolute !!m-[0 important] top-[0.8px] left-[0.6px] object-contain"
                          alt=""
                          src="/Surface-Rect.svg"
                        />
                        <img
                          className="w-[563.1px] h-[347px] relative z-[2]"
                          alt=""
                          src="/Vector2.svg"
                        />
                      </Box>
                    </Box>
                    <img
                      className="w-[129.8px] h-[129.8px] relative object-contain z-[4]"
                      alt=""
                      src="/Round-cube@2x.png"
                    />
                    <img
                      className="w-[129.8px] h-[129.8px] absolute !!m-[0 important] top-[126.6px] left-[140.1px] z-[5]"
                      alt=""
                      src="/Round-cube1.svg"
                    />
                    <img
                      className="w-[129.8px] h-[129.8px] absolute !!m-[0 important] right-[184.9px] bottom-[92.7px] object-cover z-[6]"
                      alt=""
                      src="/Cube@2x.png"
                    />
                    <Box className="flex items-start !pt-0 !pb-0 !pl-1 !pr-1">
                      <Box className="flex items-end !pt-0 !pb-0 !pl-3.5 !pr-0 gap-[8.8px] mq800:flex-wrap">
                        <Box className="h-[165.7px] w-[132.9px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[11px] box-border">
                          <Box className="flex items-start relative">
                            <Box className="h-[81.1px] w-[140.5px] !!m-[0 important] absolute bottom-[-11.4px] left-[-14.7px] flex flex-col items-start shrink-0">
                              <img
                                className="w-[56.3px] h-[46.5px] absolute !!m-[0 important] bottom-[-6.9px] left-[-11.8px] object-contain"
                                alt=""
                                src="/Vector1.svg"
                              />
                            </Box>
                            <Box className="flex items-start z-[1] shrink-0">
                              <img
                                className="h-[70px] w-[121.2px] rounded-[100px] object-contain"
                                alt=""
                                src="/Bubble-Tag1@2x.png"
                              />
                            </Box>
                          </Box>
                        </Box>
                        <Box className="flex items-start z-[4]">
                          <img
                            className="h-[82px] w-[142px] rounded-[100px] object-contain"
                            alt=""
                            src="/Bubble-Tag@2x.png"
                          />
                        </Box>
                        <Box className="flex flex-col items-start justify-end !pt-0 !pb-[9.3px] !pl-0 !pr-0">
                          <img
                            className="w-[129.8px] h-[129.8px] relative z-[4]"
                            loading="lazy"
                            alt=""
                            src="/Round-cube1.svg"
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>
                <img
                  className="h-[129.8px] w-[129.8px] absolute !!m-[0 important] right-[-65.2px] bottom-[-7.9px] z-[4] shrink-0"
                  alt=""
                  src="/Phone.svg"
                />
                <img
                  className="h-[216.3px] w-[216.4px] relative z-[7] shrink-0"
                  alt=""
                  src="/Pad.svg"
                />
              </Box>
            </section>
            <Box className="absolute top-[55px] left-[0px] flex items-start gap-[20.5px] z-[8] mq800:flex-wrap">
              <img
                className="h-[197px] w-[111px] relative"
                alt=""
                src="/Hero-Illustration-Part.svg"
              />
              <Box className="flex flex-col items-start !pt-[91px] !pb-0 !pl-0 !pr-0">
                <Typography
                  className="!m-0 w-[163px] h-6 relative inline-block mq450:text-base"
                  variant="inherit"
                  variantMapping={{ inherit: "h3" }}
                  sx={{ fontWeight: "400" }}
                >
                  Uploading Survey
                </Typography>
              </Box>
              <Box className="flex flex-col items-start !pt-[106.5px] !pb-0 !pl-0 !pr-0">
                <img
                  className="w-[184px] h-[5.8px] relative object-contain"
                  alt=""
                  src="/Arrow-1.svg"
                />
              </Box>
            </Box>
          </Box>
          <Box className="flex flex-col items-start !pt-[356.6px] !pb-0 !pl-0 !pr-[9px] mq450:!pt-[232px] mq450:box-border">
            <img
              className="w-[79px] h-[5.8px] relative object-contain"
              loading="lazy"
              alt=""
              src="/Hero-Illustration-Arrow@2x.png"
            />
          </Box>
          <Box className="flex flex-col items-start !pt-[344px] !pb-0 !pl-0 !pr-[9px] mq450:!pt-56 mq450:box-border">
            <Typography
              className="!m-0 w-[78px] h-6 relative inline-block mq450:text-base"
              variant="inherit"
              variantMapping={{ inherit: "h3" }}
              sx={{ fontWeight: "400" }}
            >
              Get Paid
            </Typography>
          </Box>
          <Box className="flex flex-col items-start !pt-[251px] !pb-0 !pl-0 !pr-0 mq450:!pt-[163px] mq450:box-border">
            <img
              className="w-[204px] h-[197px] relative object-contain"
              loading="lazy"
              alt=""
              src="/Hero-Illustration@2x.png"
            />
          </Box>
        </Box>
        <section className="w-[1240px] flex items-end justify-between gap-5 text-left text-5xl text-background-color font-['SF_Pro']">
          <div className="relative leading-[64px] mq800:text-[38px] mq800:leading-[51px] mq450:text-[29px] mq450:leading-[38px]">
            <Typography className="!m-0" variant="inherit">
              Get Paid To Share
            </Typography>
            <Typography className="!m-0" variant="inherit">
              Your Opinions
            </Typography>
          </div>
          <Box className="w-[354px] flex flex-col items-start gap-[19px] text-base">
            <div className="self-stretch relative">
              FormFi uses blockchain to secure your earnings. Every survey you
              complete builds transparency and trust.
            </div>
            <Button
              className="self-stretch"
              disableElevation
              variant="contained"
              sx={{
                textTransform: "none",
                color: "#fff",
                fontSize: "18",
                background: "#1a73eb",
                borderRadius: "0px 0px 0px 0px",
                "&:hover": { background: "#1a73eb" },
              }}
            >
              Sign up
            </Button>
          </Box>
        </section>
      </Box>
    </main>
  );
};

export default Hero as FunctionComponent<HeroType>;
