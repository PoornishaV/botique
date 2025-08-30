import React from "react";
import Footer from "./Footer/Footer";
import {
  Typography,
  Grid,
  Box,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import { PiDressBold } from "react-icons/pi";
import { GiSewingNeedle } from "react-icons/gi";
import { GiSewingMachine } from "react-icons/gi";
import about2 from "../assets/about2.png";
import { useNavigate } from "react-router-dom";
import { HiScissors } from "react-icons/hi2";
import about7 from "../assets/about7.jpg";
import about4 from "../assets/about4.jpg";
import about5 from "../assets/about5.jpg";
import about6 from "../assets/about6.jpg";
const AboutUs = () => {
  const navigate = useNavigate();
  const cards = [
    {
      id: 1,
      title: "Handcrafted Perfection",
      icon: <GiSewingMachine style={{ color: "#05445E" }} />,
    },
    {
      id: 2,
      title: "Personalized Fittings",
      icon: <GiSewingNeedle style={{ color: "#05445E" }} />,
    },
    {
      id: 3,
      title: "Exclusive Designs",
      icon: <HiScissors style={{ color: "#05445E" }} />,
    },
    {
      id: 4,
      title: "Custom Outfit",
      icon: <PiDressBold style={{ color: "#05445E" }} />,
    },
  ];
  return (
    <>
      <Grid
        container
        direction="column"
        padding={{ xs: 3, md: 5 }}
        justifyContent="center"
        spacing={1}
        mt={7}
      >
        <Grid item xs={12}>
          <Typography
            sx={{ fontSize: { xs: "28px", md: "40px" } }}
            fontFamily="Cormorant Garamond"
            fontWeight={510}
            color="#040303"
          >
            We Weave Dreams into Reality
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography
            variant="h6"
            fontFamily="Lato"
            textAlign="justify"
            color="#000000BF"
            sx={{ textIndent: "5px" }}
          >
            At Thogai, every stitch tells a story. With a passion for heritage
            and an eye for detail, we craft exquisite South Indian outfits that
            celebrate femininity, culture, and grace. Our designs are not just
            garments—they are expressions of your personality. From delicate
            embroidery to luxurious silk, every piece is made with precision and
            love.
          </Typography>
        </Grid>
      </Grid>

      <Grid
        container
        spacing={2}
        justifyContent="center"
        padding={{ xs: 3, md: 3 }}
      >
        {cards.map((item) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            key={item.id}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Card
              sx={{
                width: { xs: "90%", sm: "300px", md: "400px" },
                height: "100px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                background:
                  "linear-gradient(90deg, rgba(139, 204, 217, 0.5) 0%, rgba(252, 252, 252, 0) 100%)",
                borderRadius: "5px",
                border: "1px solid #05445E26",
                "&:hover": {
                  boxShadow: "2px 2px 10px    #05445E",
                },
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  height: "100%",
                  width: "100%",
                  gap: 1.5,
                  padding: 2,
                }}
              >
                <Box
                  sx={{
                    fontSize: "2.5rem",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  fontFamily="Lato"
                  color="#05445E"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: { md: "1.5rem", xs: "1.1rem" },
                  }}
                >
                  {item.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid
        container
        direction="column"
        spacing={1}
        justifyContent="center"
        padding={{ xs: 3, md: 4 }}
      >
        <Grid item xs={12}>
          <Typography
            sx={{ fontSize: { xs: "28px", md: "40px" } }}
            fontFamily="Cormorant Garamond"
            fontWeight={510}
            color="#040303"
          >
            Celebrating Excellence in Fashion
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography
            variant="h6"
            fontFamily="Lato"
            color="#000000BF"
            textAlign="justify"
            sx={{ textIndent: "5px" }}
          >
            We take pride in our craftsmanship, and our dedication has been
            recognized with prestigious awards in the fashion industry. Every
            award is a testament to our passion for creating timeless, elegant
            designs.
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={2} padding={1} justifyContent="center">
        {[about5, about6, about7, about4].map((src, index) => (
          <Grid
            item
            xs={12}
            sm={5}
            md={3}
            key={index}
            display="flex"
            sx={{ height: { md: "50vh", sm: "30vh", xs: "40vh" } }}
            justifyContent="center"
          >
            <Box
              component="img"
              src={src}
              sx={{
                width: { md: "90%", sm: "100%", xs: "80%" },
                height: { md: "100%", sm: "90%", xs: "90%" },
                borderRadius: "20px",
                objectFit: "cover",
              }}
            />
          </Grid>
        ))}
      </Grid>

      <Grid container padding={3} textAlign="center">
        <Grid item xs={12}>
          <Typography
            fontFamily="Lavishly Yours"
            fontSize={{ xs: "2.5rem", md: "4rem" }}
            color="#04030380"
          >
            Discover the passion and artistry behind every stitch
          </Typography>
        </Grid>
      </Grid>

      <Grid
        container
        padding={3}
        spacing={2}
        textAlign="center"
        alignItems="center"
        justifyContent="center"
        sx={{ backgroundColor: "#D4F1F4", mt: 2, mb: 0 }}
      >
        <Grid item xs={12} mt={2}>
          <Typography
            fontFamily="Cormorant Garamond"
            fontWeight={500}
            color="#040303"
            sx={{ fontSize: { xs: "28px", md: "40px" } }}
          >
            Wear the Elegance, Own the Spotlight
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6" fontFamily="Lato" color="#040303BF">
            Be a Part of Our Legacy – Let’s create an award-worthy design just
            for you!
          </Typography>
        </Grid>
        <Grid item mb={6}>
          <Button
            sx={{
              backgroundColor: "#05445E",
              color: "#ffffff",
              borderRadius: "5px",
              padding: "10px 20px",
              fontSize: "1rem",
            }}
            onClick={() => {
              navigate("/contact");
              window.scrollTo(0, 0);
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

export default AboutUs;
