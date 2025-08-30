import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Box, Typography, Grid, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { List, ListItem, ListItemButton } from "@mui/material";

const Footer = () => {
  return (
    <footer
      style={{
        marginTop: "25px",
        padding: "20px",
        textAlign: "center",
        alignItems: "center",
        backgroundColor: "#05445E",
        color: "#333",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Cormorant Garamond",
          fontWeight: "600",
          fontSize: "30px",
          color: " white",
          lineHeight: "77.5px",
        }}
      >
        THOGAI DESIGNERS
      </Typography>
      <Stack direction="column" spacing={2} m={3}>
        <ListItemButton
          component={Link}
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          sx={{
            fontFamily: "Lato",
            fontWeight: 400,
            fontSize: "20px",
            justifyContent: "center",
            color: " #D4F1F4",
          }}
        >
          Home
        </ListItemButton>

        <ListItemButton
          component={Link}
          to="/about"
          onClick={() => window.scrollTo(0, 0)}
          sx={{
            fontFamily: "Lato",
            fontWeight: 400,
            fontSize: "20px",
            justifyContent: "center",
            color: " #D4F1F4",
          }}
        >
          About
        </ListItemButton>

        <ListItemButton
          component={Link}
          to="/collections"
          onClick={() => window.scrollTo(0, 0)}
          sx={{
            fontFamily: "Lato",
            fontWeight: 400,
            fontSize: "20px",
            justifyContent: "center",
            color: " #D4F1F4",
          }}
        >
          Collections
        </ListItemButton>

        <ListItemButton
          component={Link}
          to="/contact"
          onClick={() => window.scrollTo(0, 0)}
          sx={{
            fontFamily: "Lato",
            fontWeight: 400,
            fontSize: "20px",
            justifyContent: "center",
            color: " #D4F1F4",
          }}
        >
          Contact
        </ListItemButton>
      </Stack>{" "}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "1rem",
          textAlign: "center",
        }}
      >
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Follow Thogai on Facebook"
          style={{ color: "inherit", textDecoration: "none" }}
        >
          <FacebookIcon
            fontSize="large"
            sx={{
              backgroundColor: " #189AB4",
              color: "white",
              borderRadius: "50%",
              padding: "10px",
            }}
          />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Follow Thogai on Instagram"
          style={{ color: "inherit", textDecoration: "none" }}
        >
          <InstagramIcon
            fontSize="large"
            sx={{
              backgroundColor: " #189AB4",
              color: "white",
              borderRadius: "50%",
              padding: "10px",
            }}
          />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Follow Thogai on Twitter"
          style={{ color: "inherit", textDecoration: "none" }}
        >
          <TwitterIcon
            fontSize="large"
            sx={{
              backgroundColor: " #189AB4",
              color: "white",
              borderRadius: "50%",
              padding: "10px",
            }}
          />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
