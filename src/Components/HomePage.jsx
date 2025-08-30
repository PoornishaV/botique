import React from "react";
import { Box, Typography, Grid, Button, Stack } from "@mui/material";
import home1 from "../assets/home1.png";
import home2 from "../assets/home2.png";
import home3 from "../assets/home3.png";
import home4 from "../assets/home4.png";
import home5 from "../assets/home5.png";
import home6 from "../assets/home6.png";
import home7 from "../assets/home7.svg";
import saree2 from "../assets/saree2.jpg";
import saree3 from "../assets/saree3.jpg";
import saree4 from "../assets/saree4.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "./Footer/Footer";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 3000,
  };

  return (
    <>
      <Grid
        container
        mt={7}
        spacing={2}
        sx={{
          height: { xs: "100%", sm: "100%", md: "60vh" },
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Grid
          item
          xs={12}
          md={3.9}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            p: 2,
          }}
        >
          <Box sx={{ maxWidth: "80%", textAlign: "left", p: 2 }}>
            <Typography
              sx={{
                fontFamily: "Lato",
                fontSize: { xs: "16px", md: "20px" },
                fontWeight: 400,
                color: "#04030380",
              }}
            >
              Beauty and Elegance
            </Typography>
            <Typography
              sx={{
                fontFamily: "Cormorant Garamond",
                fontSize: { xs: "28px", md: "48px" },
                fontWeight: 500,
                color: "black",
                my: 2,
              }}
            >
              Celebrate Every Occasion with Perfect Attire
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#05445E",
                  borderRadius: "5px",
                  padding: "10px 20px",
                  fontSize: "1rem",
                }}
                onClick={() => {
                  navigate("/collections");
                  window.scrollTo(0, 0);
                }}
              >
                Our Collections
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  navigate("/contact");
                  window.scrollTo(0, 0);
                }}
                sx={{
                  backgroundColor: "#D4F1F4",
                  color: "#000",
                  borderRadius: "5px",
                  padding: "10px 20px",
                  fontSize: "1rem",
                }}
              >
                Custom Outfit
              </Button>
            </Stack>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          md={8.1}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <Box
            sx={{
              width: "96%",
              height: { xs: "auto", sm: "auto", md: "60vh" },
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <Slider {...settings} style={{ width: "100%", height: "100%" }}>
              {[saree2, saree3, saree4].map((image, index) => (
                <div
                  key={index}
                  style={{ display: "flex", justifyContent: "center" }}
                >
                  <img
                    src={image}
                    alt="girl with Saree"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "5px",
                    }}
                  />
                </div>
              ))}
            </Slider>
          </Box>
        </Grid>
      </Grid>
      <Grid
        container
        sx={{
          height: { xs: "auto", md: "75vh" },
          flexDirection: { xs: "column", md: "row" },
          padding: 2,
        }}
      >
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            padding: 1,
            position: "relative",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: 330, sm: 400, md: "100%" },
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Link to="/collections#salwar">
              <img
                src={home2}
                alt="Salwar"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "50%",
                  background:
                    "linear-gradient(transparent, rgba(5, 68, 94, 0.7))",
                }}
              />

              {/* Title Text */}
              <Typography
                variant="h4"
                sx={{
                  position: "absolute",
                  bottom: "5%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: 20, sm: 30, md: 60 }, // Dynamic font size
                  fontFamily: "Cormorant Garamond",
                  textShadow: "2px 2px 10px rgba(43, 39, 39, 0.7)",
                }}
              >
                SALWAR
              </Typography>
            </Link>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            padding: 1,
          }}
        >
          {/* First Image */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: 330, sm: 400, md: "50%" },
              marginBottom: "2%",
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <Link to="/collections#blouse">
              {" "}
              <img
                src={home3}
                alt="Image 2"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Gradient Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "50%", // Adjust transparency area
                  background:
                    "linear-gradient(transparent, rgba(5, 68, 94, 0.7))",
                }}
              />
              {/* Text Overlay */}
              <Typography
                variant="h5"
                sx={{
                  position: "absolute",
                  bottom: "5%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: 20, sm: 30, md: 40 },
                  fontFamily: "Cormorant Garamond",
                  textShadow: "2px 2px 10px rgba(43, 39, 39, 0.7)",
                }}
              >
                BLOUSE
              </Typography>
            </Link>
          </Box>

          {/* Second Image */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: 330, sm: 400, md: "50%" },
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <Link to="/collections#pavadai">
              {" "}
              <img
                src={home4}
                alt="Image 3"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Gradient Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "50%", // Adjust transparency area
                  background:
                    "linear-gradient(transparent, rgba(5, 68, 94, 0.7))",
                }}
              />
              <Typography
                variant="h5"
                sx={{
                  position: "absolute",
                  bottom: "5%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: 20, sm: 30, md: 40 },
                  fontFamily: "Cormorant Garamond",
                  textShadow: "2px 2px 10px rgba(43, 39, 39, 0.7)",
                }}
              >
                PATTU PAVADAI
              </Typography>
            </Link>
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            padding: 1,
          }}
        >
          {/* First Image */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: 330, sm: 450, md: "50%" },
              marginBottom: "2%",
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <Link to="/collections#lehenga">
              <img
                src={home5}
                alt="Image 5"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              {/* Gradient Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "50%", // Adjust transparency area
                  background:
                    "linear-gradient(transparent, rgba(5, 68, 94, 0.7))",
                }}
              />

              {/* Text Overlay */}
              <Typography
                variant="h5"
                sx={{
                  position: "absolute",
                  bottom: "5%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: 20, sm: 30, md: 40 },
                  fontFamily: "Cormorant Garamond",
                  textShadow: "2px 2px 10px rgba(43, 39, 39, 0.7)",
                }}
              >
                LEHENGA
              </Typography>
            </Link>
          </Box>

          {/* Second Image */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: { xs: 330, sm: 450, md: "50%" },
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <Link to="/collections#pavadai">
              {" "}
              <img
                src={home6}
                alt="Image 6"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Gradient Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  height: "50%", // Adjust transparency area
                  background:
                    "linear-gradient(transparent, rgba(5, 68, 94, 0.7))",
                }}
              />
              <Typography
                variant="h5"
                sx={{
                  position: "absolute",
                  bottom: "5%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: 20, sm: 30, md: 40 },
                  fontFamily: "Cormorant Garamond",
                  textShadow: "2px 2px 10px rgba(43, 39, 39, 0.7)",
                }}
              >
                FROCK
              </Typography>
            </Link>
          </Box>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        sx={{
          textAlign: "center",
          mt: 3,
          px: 2,
        }}
      >
        <Grid item xs={12}>
          <Typography
            sx={{
              fontSize: { xs: "16px", md: "20px" },
              fontWeight: 400,
              mb: 2,
              fontFamily: "Lato",
            }}
          >
            Ready to find your perfect style? Explore our curated collections
            today!
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#05445E",
              borderRadius: "5px",
              padding: "10px 20px",
              fontSize: "1rem",
            }}
            onClick={() => {
              navigate("/collections");
              window.scrollTo(0, 0);
            }}
          >
            Our Collections
          </Button>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        mt={3}
        sx={{
          textAlign: "center",
          alignContent: "center",
          justifyContent: "center",
          py: { xs: 5, md: 7 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <img
          src={home7}
          alt="Background Image"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "320px",
            objectFit: "cover",
            zIndex: -1,
          }}
        />

        <Grid item xs={12} sx={{ position: "relative", zIndex: 1, px: 2 }}>
          <Typography
            sx={{
              fontSize: { xs: "28px", md: "40px" },
              fontFamily: "Cormorant Garamond",
              fontWeight: 500,
            }}
          >
            Every stitch we create is as unique and vibrant as a peacock
            feather.
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "16px", md: "22px" },
              mt: 1,
              fontFamily: "Lato",
            }}
          >
            Bring Your Dream Outfit to Life - Start Customizing Now!
          </Typography>
        </Grid>

        <Grid item xs={12} sx={{ position: "relative", zIndex: 2, mb: 2 }}>
          <Button
            variant="contained"
            onClick={() => {
              navigate("/contact");
              window.scrollTo(0, 0);
            }}
            sx={{
              backgroundColor: "#05445E",
              borderRadius: "5px",
              padding: "10px 20px",
              fontSize: "1rem",
            }}
          >
            CUSTOMIZE YOUR OUTFIT
          </Button>
        </Grid>
      </Grid>

      <Footer />
    </>
  );
};

export default HomePage;
