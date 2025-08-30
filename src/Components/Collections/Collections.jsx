import React, { useEffect } from "react";
import Footer from "../Footer/Footer";
import { Box, Card, CardMedia, Divider, Typography, Grid } from "@mui/material";
import { products } from "./utils";
import AnimatedTaglines from "./CollectionsTagLine";
import { useLocation } from "react-router-dom";

const Collections = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  const blouseSection = products.filter((item) => item.section === "blouse");
  const pavadaiSection = products.filter((item) => item.section === "pavadai");
  const legengaSection = products.filter((item) => item.section === "lehenga");
  const salwarSection = products.filter((item) => item.section === "salwar");

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        mt: 10,
      }}
    >
      <AnimatedTaglines />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Box padding={{ xs: 1, md: 2 }}>
          <Box id="blouse" sx={{ textAlign: "left", paddingLeft: "2rem" }}>
            <Typography
              fontWeight={600}
              fontFamily="Cormorant Garamond"
              color="#008080"
              sx={{ fontSize: { xs: "35px", md: "40px" } }}
            >
              Blouse
            </Typography>
            <Divider
              sx={{
                width: "110px",
                height: 4,
                backgroundColor: "#008080",
                mb: 2,
              }}
            />
          </Box>
          <Box>
            <Grid container direction="row" spacing={1}>
              {blouseSection.map((items) => (
                <Grid
                  item
                  xs={12}
                  md={2}
                  sm={5}
                  key={items.id}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    m: 4,
                    ml: 3.7,
                  }}
                >
                  <Card
                    sx={{
                      width: "100%",
                      maxWidth: "300px",
                      height: { md: "320px", sm: "300px", xs: "280px" },
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      borderRadius: "5px",
                      "&:hover": {
                        transform: "scale(1.05)",
                        boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.2)",
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      alt={items.section}
                      image={items.image}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        transition: "transform 0.5s ease-in-out",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box id="pavadai" sx={{ textAlign: "left", paddingLeft: "2rem" }}>
            <Typography
              fontWeight={600}
              fontFamily="Cormorant Garamond"
              color="#008080"
              sx={{ fontSize: { xs: "35px", md: "40px" } }}
            >
              Pattu Pavadai
            </Typography>
            <Divider
              sx={{
                width: "220px",
                height: 4,
                backgroundColor: "#008080",
                mb: 2,
              }}
            />
          </Box>
          <Grid container direction="row" spacing={3}>
            {pavadaiSection.map((items) => (
              <Grid
                item
                xs={12}
                md={2}
                sm={5}
                key={items.id}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  m: 4,
                  ml: 3.7,
                }}
              >
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: "300px",
                    height: "320px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "5px",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.2)",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    alt={items.section}
                    image={items.image}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      transition: "transform 0.5s ease-in-out",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box id="lehenga" sx={{ textAlign: "left", paddingLeft: "2rem" }}>
            <Typography
              fontWeight={600}
              fontFamily="Cormorant Garamond"
              color="#008080"
              sx={{ fontSize: { xs: "35px", md: "40px" } }}
            >
              Lehenga
            </Typography>
            <Divider
              sx={{
                width: "110px",
                height: 4,
                backgroundColor: "#008080",
                mb: 2,
              }}
            />
          </Box>
          <Grid container direction="row" spacing={3}>
            {legengaSection.map((items) => (
              <Grid
                item
                xs={12}
                md={2}
                sm={5}
                key={items.id}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  m: 4,
                  ml: 3.7,
                }}
              >
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: "300px",
                    height: "320px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "5px",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.2)",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    alt={items.section}
                    image={items.image}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      transition: "transform 0.5s ease-in-out",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box id="salwar" sx={{ textAlign: "left", paddingLeft: "2rem" }}>
            <Typography
              fontWeight={600}
              fontFamily="Cormorant Garamond"
              color="#008080"
              sx={{ fontSize: { xs: "35px", md: "40px" } }}
            >
              Salwar
            </Typography>
            <Divider
              sx={{
                width: "110px",
                height: 4,
                backgroundColor: "#008080",
                mb: 2,
              }}
            />
          </Box>
          <Grid container direction="row" spacing={3}>
            {salwarSection.map((items) => (
              <Grid
                item
                xs={12}
                md={2}
                sm={5}
                key={items.id}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  m: 4,
                  ml: 3.7,
                }}
              >
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: "300px",
                    height: "320px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "5px",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0px 10px 15px rgba(0, 0, 0, 0.2)",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    alt={items.section}
                    image={items.image}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      transition: "transform 0.5s ease-in-out",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default Collections;
