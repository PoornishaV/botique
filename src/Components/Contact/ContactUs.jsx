import React, { useState } from "react";
import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
  useTheme,
  useMediaQuery,
  CircularProgress,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Footer from "../Footer/Footer";
import { motion } from "framer-motion";

const ContactUs = () => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };
  const [loading, setLoading] = useState(true);

  return (
    <Box marginTop={12}>
      <Box m={isMdDown ? 2 : 8}>
        <Typography
          mt={4}
          sx={{
            fontSize: isMdDown ? "32px" : "40px",
            fontWeight: 500,
            fontFamily: "Cormorant Garamond",
          }}
        >
          Have your design in mind?
        </Typography>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={textVariants}
          transition={{ delay: 4.0 }}
        >
          {" "}
          <Typography
            sx={{
              fontSize: isMdDown ? "25px" : "40px",
              fontWeight: 500,
              fontFamily: "Cormorant Garamond",
              color: "#05445EBF",
            }}
            mt={1}
          >
            Let's Create Something Beautiful Together
          </Typography>{" "}
        </motion.div>

        <Grid container spacing={4} mt={0}>
          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                textAlign: "center",
                p: 4,
                backgroundColor: "#e8f7fd",
                borderRadius: 3,
                "&:hover": {
                  boxShadow: "0px 4px 9px rgba(5, 68, 94, 0.7)",
                },
                boxShadow: "0px 4px 5px rgba(5, 68, 94, 0.5)",
              }}
            >
              <CardContent>
                {" "}
                <a href="tel:0123456789" style={{ textDecoration: "none" }}>
                  <PhoneIcon
                    sx={{
                      backgroundColor: "  #05445EBF",
                      color: "white",
                      borderRadius: "100%",
                      padding: "12px",
                      fontSize: { md: "40px", xs: "18px" },
                    }}
                  />
                </a>
                <Typography
                  sx={{
                    fontSize: { md: "32px", xs: "20px" },
                    fontWeight: 700,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                  mt={1}
                >
                  CALL
                </Typography>
                <Typography
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                >
                  Call us Directly
                </Typography>
                <Typography
                  component="a"
                  href="tel:0123456789"
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: "#05445E",
                    textDecoration: "none",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  01234 56789
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                textAlign: "center",
                p: 4,
                backgroundColor: "#e8f7fd",
                borderRadius: 3,

                "&:hover": {
                  boxShadow: "0px 4px 9px rgba(5, 68, 94, 0.7)",
                },
                boxShadow: "0px 4px 5px rgba(5, 68, 94, 0.5)",
              }}
            >
              <CardContent>
                <a
                  href="mailto:thogai@gmail.com"
                  style={{ textDecoration: "none" }}
                >
                  <EmailIcon
                    sx={{
                      backgroundColor: "  #05445EBF",
                      color: "white",
                      borderRadius: "100%",
                      padding: "12px",
                      fontSize: { md: "40px", xs: "18px" },
                    }}
                  />
                </a>
                <Typography
                  sx={{
                    fontSize: { md: "32px", xs: "20px" },
                    fontWeight: 700,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                  mt={1}
                >
                  MAIL
                </Typography>
                <Typography
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                >
                  Get a Quote
                </Typography>
                <Typography
                  component="a"
                  href="mailto:thogai@gmail.com"
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: "#05445E",
                    textDecoration: "none",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  thogai@gmail.com
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                textAlign: "center",
                p: 4,
                backgroundColor: "#e8f7fd",
                borderRadius: 3,

                "&:hover": {
                  boxShadow: "0px 4px 9px rgba(5, 68, 94, 0.7)",
                },
                boxShadow: "0px 4px 5px rgba(5, 68, 94, 0.5)",
              }}
            >
              <CardContent>
                <LocationOnIcon
                  sx={{
                    backgroundColor: "  #05445EBF",
                    color: "white",
                    borderRadius: "100%",
                    padding: "12px",
                    fontSize: { md: "40px", xs: "18px" },
                  }}
                />
                <Typography
                  sx={{
                    fontSize: { md: "32px", xs: "20px" },
                    fontWeight: 700,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                  mt={1}
                >
                  LOCATION
                </Typography>
                <Typography
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                >
                  Soolai
                </Typography>
                <Typography
                  sx={{
                    fontSize: { md: "22px", xs: "18px" },
                    fontWeight: 400,
                    fontFamily: "Lato",
                    color: " #05445E",
                  }}
                >
                  Erode
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box mt={5}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={5}>
              <Typography
                sx={{
                  fontSize: { md: "60px", xs: "40px" },
                  fontWeight: 400,
                  fontFamily: "'Lavishly Yours', cursive",
                  color: "#04030380",
                }}
              >
                Design your dream outfit
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Cormorant Garamond",
                  fontWeight: 500,
                  fontSize: { md: "40px", xs: "32px" },
                  marginTop: 2,
                }}
              >
                VISIT THOGAI
              </Typography>
              <Typography
                sx={{ fontFamily: "Lato", fontWeight: 400, fontSize: "22px" }}
              >
                Custom your dress for every occasion
              </Typography>
            </Grid>

            <Grid item xs={12} sm={7}>
              <Box
                sx={{ position: "relative", width: "100%", height: "350px" }}
              >
                {loading && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <CircularProgress size={50} sx={{ color: " #05445E" }} />
                  </Box>
                )}

                <iframe
                  title="Google Map"
                  width="100%"
                  height="350"
                  style={{
                    border: 0,
                    borderRadius: "10px",
                  }}
                  loading="lazy"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.8964036771454!2d77.66632271185526!3d11.415064888728423!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9691de86ac8d3%3A0x93316ac09583e09f!2sIRTT%20chittode!5e0!3m2!1sen!2sin!4v1738679508540!5m2!1sen!2sin"
                  onLoad={() => setLoading(false)}
                ></iframe>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default ContactUs;
