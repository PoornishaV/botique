import { Typography } from "@mui/material";
import { motion } from "framer-motion";
const AnimatedTaglines = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography
          sx={{
            fontSize: { xs: "28px", md: "40px" },
            color: "#008080",
            marginBottom: "0.1rem",
            fontFamily: "Cormorant Garamond",
            fontWeight: 900,
            marginTop: 2.4,
          }}
        >
          New Arrivals, Fresh Picks!
        </Typography>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        {" "}
        <Typography
          sx={{
            fontSize: { xs: "23px", md: "34px" },
            fontWeight: 500,
            fontFamily: "Cormorant Garamond",
          }}
        >
          Handpicked Just for You.
        </Typography>
      </motion.div>
    </div>
  );
};

export default AnimatedTaglines;
