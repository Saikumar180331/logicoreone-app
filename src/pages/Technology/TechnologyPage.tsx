// import {
//   Box,
//   Card,
//   CardContent,
//   Chip,
//   Container,
//   Typography,
// } from "@mui/material";

// import { motion } from "framer-motion";

// import PageHero from "../../components/common/PageHero";
// import SectionTitle from "../../components/common/SectionTitle";


// const categories = [
//   {
//     title: "Frontend",
//     technologies: [
//       "React",
//       "TypeScript",
//       "Material UI",
//       "HTML5",
//       "CSS3",
//     ],
//   },

//   {
//     title: "Backend",
//     technologies: [
//       "Python",
//       "Java",
//       "FastAPI",
//       "REST APIs",
//     ],
//   },

//   {
//     title: "AI & Machine Learning",
//     technologies: [
//       "LLMs",
//       "LangChain",
//       "LangGraph",
//       "RAG",
//       "Machine Learning",
//     ],
//   },

//   {
//     title: "Data & Analytics",
//     technologies: [
//       "SQL",
//       "Power BI",
//       "Data Analytics",
//     ],
//   },

//   {
//     title: "Cloud & Integration",
//     technologies: [
//       "Cloud Technologies",
//       "REST APIs",
//       "AI Integration",
//     ],
//   },
// ];

// function TechnologyPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="Modern Technology"
//         title="The Technologies That Make It Possible"
//         description="We combine modern frontend, backend, cloud, data and AI technologies to create scalable, reliable and intelligent solutions."
//         image="/images/technology-bg.jpg"
//       />

//       <Box
//         sx={{
//           py: 8,

//           backgroundColor:
//             "background.default",
//         }}
//       >
//         <Container maxWidth="xl">
//           <Box
//             sx={{
//               display: "grid",

//               gridTemplateColumns: {
//                 xs: "1fr",
//                 lg: "1fr 1fr",
//               },

//               alignItems: "center",

//               gap: 6,

//               mb: 10,
//             }}
//           >
//             <Box>
//               <Typography
//                 variant="h3"
//                 sx={{
//                   color: "text.primary",

//                   fontWeight: 800,

//                   mb: 3,
//                 }}
//               >

//               </Typography>

//               <Typography
//                 sx={{
//                   color: "text.secondary",

//                   lineHeight: 1.8,

//                   fontSize: "1.08rem",
//                 }}
//               >
//               </Typography>
//             </Box>

            
//           </Box>

//           <SectionTitle
//             title="Our Technology Stack"
//             subtitle="Modern tools and frameworks that power our solutions."
//           />

//           <Box
//             sx={{
//               display: "grid",

//               gridTemplateColumns: {
//                 xs: "1fr",
//                 md: "repeat(2,1fr)",
//                 lg: "repeat(3,1fr)",
//               },

//               gap: 3,
//             }}
//           >
//             {categories.map((category, index) => (
//               <Box
//                 key={category.title}
//                 component={motion.div}
//                 initial={{
//                   opacity: 0,
//                   y: 30,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 viewport={{
//                   once: true,
//                 }}
//                 transition={{
//                   delay: index * 0.07,
//                 }}
//               >
//                 <Card
//                   sx={{
//                     height: "100%",

//                     backgroundColor:
//                       "background.paper",

//                     border: "1px solid",

//                     borderColor: "divider",

//                     transition: ".25s",

//                     "&:hover": {
//                       transform:
//                         "translateY(-8px)",

//                       borderColor:
//                         "primary.main",
//                     },
//                   }}
//                 >
//                   <CardContent sx={{ p: 4 }}>
//                     <Typography
//                       variant="h5"
//                       sx={{
//                         color: "text.primary",

//                         fontWeight: 700,

//                         mb: 3,
//                       }}
//                     >
//                       {category.title}
//                     </Typography>

//                     <Box
//                       sx={{
//                         display: "flex",

//                         flexWrap: "wrap",

//                         gap: 1,
//                       }}
//                     >
//                       {category.technologies.map(
//                         (technology) => (
//                           <Chip
//                             key={technology}
//                             label={technology}
//                             sx={{
//                               backgroundColor:
//                                 "action.hover",

//                               color: "text.primary",

//                               border: "1px solid",

//                               borderColor:
//                                 "divider",

//                               fontWeight: 600,
//                             }}
//                           />
//                         )
//                       )}
//                     </Box>
//                   </CardContent>
//                 </Card>
//               </Box>
//             ))}
//           </Box>
//         </Container>
//       </Box>
//     </>
//   );
// }

// export default TechnologyPage;