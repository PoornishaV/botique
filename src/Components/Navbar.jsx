import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  List,
  ListItem,
  Typography,
  Box,
  ListItemButton,
  IconButton,
  Drawer,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import CollectionsIcon from "@mui/icons-material/Collections";
import PhoneIcon from "@mui/icons-material/Phone";
import CancelIcon from "@mui/icons-material/Cancel";
import logo from "../assets/logo.png";
import { useMediaQuery, useTheme } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { text: "Home", icon: <HomeIcon />, path: "/" },
  { text: "About", icon: <InfoIcon />, path: "/about" },
  { text: "Collections", icon: <CollectionsIcon />, path: "/collections" },
  { text: "Contact", icon: <PhoneIcon />, path: "/contact" },
];

const Navbar = () => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [activeItem, setActiveItem] = useState(
    location.pathname + location.hash
  );

  useEffect(() => {
    setActiveItem(location.pathname + location.hash);
  }, [location]);

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [openDrawer, setOpenDrawer] = useState(false);

  const toggleDrawer = (open) => () => {
    setOpenDrawer(open);
  };

  const handleItemClick = (path) => {
    setActiveItem(path);
    setOpenDrawer(false);
  };

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 10000,
          bgcolor: "#D4F1F4",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
        }}
      >
        <Typography
          m={1}
          sx={{
            fontFamily: "Cormorant Garamond",
            fontSize: "24px",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            color: "#05445E",
          }}
        >
          <Box
            onClick={() => navigate("/")}
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
          >
            <Box
              component={"img"}
              src={logo}
              alt="logo"
              width="2rem"
              height="2rem"
              onClick={() => navigate("/")}
            />
            THOGAI DESIGNERS
          </Box>
        </Typography>

        {!isMobile && (
          <List
            sx={{ display: "flex", width: "25%", justifyContent: "flex-end" }}
          >
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={() => handleItemClick(item.path)}
                  sx={{
                    fontFamily: "Cormorant Garamond",
                    fontWeight: 600,
                    fontSize: "20px",
                    justifyContent: "center",
                    display: "flex",
                    gap: 1,
                    marginRight: 2,
                    color: "#05445E",
                    backgroundColor:
                      location.pathname === item.path ? "white" : "",
                  }}
                >
                  {/* {item.icon} */}
                  {item.text}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}

        {isMobile && (
          <IconButton sx={{ marginRight: 3, color: "#05445E" }}>
            {!openDrawer ? (
              <MenuIcon
                sx={{ fontSize: "30px" }}
                onClick={toggleDrawer(true)}
              />
            ) : (
              <ExpandMoreIcon
                sx={{ fontSize: "30px" }}
                onClick={toggleDrawer(false)}
              />
            )}
          </IconButton>
        )}
      </Box>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="top"
        open={openDrawer}
        onClose={toggleDrawer(false)}
        sx={{ "& .MuiDrawer-paper": { width: "100%", height: "auto" } }}
      >
        <Box
          sx={{
            mt: 8.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <List
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {menuItems.map((item) => (
              <ListItem
                key={item.text}
                disablePadding
                sx={{
                  backgroundColor:
                    location.pathname === item.path ? "#D4F1F4" : "transparent",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
                onClick={() => handleItemClick(item.path)}
              >
                <ListItemButton
                  component={Link}
                  to={item.path}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    maxWidth: "140px",
                    padding: "12px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      gap: 1,
                      color: "#05445E",
                    }}
                  >
                    <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                      {item.text}
                    </Typography>
                  </Box>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
