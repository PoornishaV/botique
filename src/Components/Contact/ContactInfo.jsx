import React from "react";
import { Box, Grid, Typography, Link, IconButton } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";

const ContactInfo = () => {
  return (
    <Box
      sx={{
        background: "#333",
        color: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        height: "100%",
        m: 2,
      }}
    >
      <Grid container spacing={8} justifyContent="center">
        {" "}
        <Grid item xs={12} sm={6} md={6}>
          {" "}
          <Box>
            <IconButton
              aria-label="Phone"
              sx={{ padding: 0.5, backgroundColor: "white" }}
            >
              {" "}
              <LocationOnIcon
                sx={{
                  backgroundColor: " #189AB4",
                  color: "white",
                  borderRadius: "50%",
                  padding: "12px",
                  fontSize: "35px",
                }}
              />
            </IconButton>
            <Typography variant="h5" gutterBottom m={2}>
              ADDRESS:
            </Typography>
            <Typography>121 Rock Sreet, 21 Avenue,</Typography>
            <Typography>New York, NY 92103-9000</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Box>
            <IconButton
              aria-label="Phone"
              sx={{ padding: 0.5, backgroundColor: "white" }}
            >
              {" "}
              <EmailIcon
                sx={{
                  backgroundColor: " #189AB4",
                  color: "white",
                  borderRadius: "50%",
                  padding: "12px",
                  fontSize: "35px",
                }}
              />
            </IconButton>
            <Typography variant="h5" gutterBottom m={2}>
              EMAIL:
            </Typography>
            <Typography>
              <Link href="mailto:hello@company.com" color="inherit">
                hello@company.com
              </Link>
            </Typography>
            <Typography>
              <Link href="mailto:support@company.com" color="inherit">
                support@company.com
              </Link>
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Box>
            <IconButton
              aria-label="Phone"
              sx={{ padding: 0.5, backgroundColor: "white" }}
            >
              {" "}
              <PhoneIcon
                sx={{
                  backgroundColor: " #189AB4",
                  color: "white",
                  borderRadius: "50%",
                  padding: "12px",
                  fontSize: "35px",
                }}
              />
            </IconButton>
            <Typography variant="h5" gutterBottom m={2}>
              CALL US:
            </Typography>
            <Typography>
              Phone:{" "}
              <Link href="tel:+1234567891" color="inherit" marginLeft={1}>
                1 (234) 567-891
              </Link>{" "}
              <Typography m={1}>
                Whatsapp:{" "}
                <Link
                  href="https://wa.me/1234987654"
                  target="_blank"
                  color="inherit"
                  marginLeft={1}
                >
                  1 (234) 987-654
                </Link>{" "}
              </Typography>{" "}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          {" "}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant="h5" gutterBottom m={2}>
              CONTACT US
            </Typography>
            <Typography paragraph>
              Contact us for a quote. Help or to join the team.
            </Typography>
            <Box sx={{ display: "flex", gap: "10px" }}>
              <IconButton
                component={Link}
                href="https://www.facebook.com"
                target="_blank"
              >
                <FacebookIcon sx={{ color: "white" }} />
              </IconButton>
              <IconButton
                component={Link}
                href="https://www.twitter.com"
                target="_blank"
              >
                <TwitterIcon sx={{ color: "white" }} />
              </IconButton>
              <IconButton
                component={Link}
                href="https://www.instagram.com"
                target="_blank"
              >
                <InstagramIcon sx={{ color: "white" }} />
              </IconButton>
              <IconButton
                component={Link}
                href="https://www.pinterest.com"
                target="_blank"
              >
                <PinterestIcon sx={{ color: "white" }} />
              </IconButton>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactInfo;
