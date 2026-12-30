import {
  Box,
  Chip,
  Container,
} from "@mui/material";

import SectionTitle from "../common/SectionTitle";

import { technologies } from "../../data/technologies";

function TechnologiesSection() {
  return (
    <Box
      sx={{
        py: {
          xs: 9,
          md: 12,
        },

        backgroundColor:
          "background.default",
      }}
    >
      <Container maxWidth="xl">
        <SectionTitle
          title="Technologies We Work With"
          subtitle="We combine modern software engineering, data platforms and AI technologies to build scalable business solutions."
        />

        <Box
          sx={{
            display: "flex",

            justifyContent:
              "center",

            flexWrap: "wrap",

            gap: 2,
          }}
        >
          {technologies.map(
            (technology) => (
              <Chip
                key={technology}
                label={technology}
                sx={{
                  px: 2,

                  py: 2.7,

                  fontSize: "1rem",

                  fontWeight: 600,

                  backgroundColor:
                    "background.paper",

                  color: "text.primary",

                  border: "1px solid",

                  borderColor:
                    "divider",
                }}
              />
            )
          )}
        </Box>
      </Container>
    </Box>
  );
}

export default TechnologiesSection;