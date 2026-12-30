import { useEffect, useRef, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  IconButton,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CloseIcon from "@mui/icons-material/Close";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { motion, AnimatePresence } from "framer-motion";

import { useNavigate } from "react-router-dom";

import type { ChatMessage } from "../../types/chat";

import {
  FOLLOW_UP_RESPONSES,
  INITIAL_ASSISTANT_MESSAGE,
  INITIAL_QUICK_ACTIONS,
} from "../../data/chatResponses";
import { COMPANY_EMAIL, COMPANY_NAME } from "../../utils/constants";

function LogicoreAssist() {
  const navigate = useNavigate();
  const nextIdRef = useRef(2);
  const timersRef = useRef<number[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);

  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "assistant",
      text: INITIAL_ASSISTANT_MESSAGE,
    },
  ]);

  const [followUps, setFollowUps] = useState<string[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, followUps, open]);

  const schedule = (fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
  };

  const addMessage = (
    sender: "assistant" | "user",
    text: string
  ) => {
    const id = nextIdRef.current++;
    setMessages((previous) => [
      ...previous,
      {
        id,
        sender,
        text,
      },
    ]);
  };

  const handleQuickAction = (
    label: string,
    response: string,
    nextFollowUps: string[] = []
  ) => {
    addMessage("user", label);

    schedule(() => {
      addMessage("assistant", response);

      setFollowUps(nextFollowUps);
    }, 250);
  };

  const handleFollowUp = (label: string) => {
    if (label === "Open Contact Page") {
      addMessage("user", label);

      addMessage(
        "assistant",
        `I'll take you to the ${COMPANY_NAME} Contact Us page.`
      );

      schedule(() => {
        navigate("/contact");

        setOpen(false);
      }, 500);

      return;
    }

    addMessage("user", label);

    const response =
      FOLLOW_UP_RESPONSES[label] ??
      `I can help you learn more about ${COMPANY_NAME}'s AI, automation, data and software capabilities.`;

    schedule(() => {
      addMessage("assistant", response);

      setFollowUps([]);
    }, 250);
  };

  const handleSend = () => {
    const trimmed = input.trim();

    if (!trimmed) {
      return;
    }

    addMessage("user", trimmed);

    setInput("");

    setFollowUps([]);

    /*
      This is temporary frontend logic.

      Later, this section will call the secure
      FastAPI AI backend instead.
    */

    const lowerText = trimmed.toLowerCase();

    let response =
      "Thanks for your question. I can currently help with LogicoreOne's AI solutions, services, automation capabilities, projects and contact information.";

    if (
      lowerText.includes("rag") ||
      lowerText.includes("document") ||
      lowerText.includes("knowledge")
    ) {
      response =
        "LogicoreOne can use Retrieval-Augmented Generation (RAG) to connect AI models with trusted business documents, databases and enterprise knowledge. This can support internal knowledge assistants, document Q&A and intelligent search.";
    } else if (
      lowerText.includes("agent") ||
      lowerText.includes("autonomous")
    ) {
      response =
        "LogicoreOne builds AI Agent solutions that can reason, retrieve information, use tools, call APIs and complete multi-step business workflows.";
    } else if (
      lowerText.includes("automation") ||
      lowerText.includes("automate")
    ) {
      response =
        "LogicoreOne combines AI, APIs and workflow automation to reduce repetitive manual work and connect business processes across systems.";
    } else if (
      lowerText.includes("power bi") ||
      lowerText.includes("analytics") ||
      lowerText.includes("data")
    ) {
      response =
        "LogicoreOne provides Data Analytics and Power BI solutions that transform business data into dashboards, insights and information that supports better decision-making.";
    } else if (
      lowerText.includes("generative") ||
      lowerText.includes("llm") ||
      lowerText.includes("chatbot")
    ) {
      response =
        "LogicoreOne develops Generative AI applications including intelligent assistants, knowledge systems, content workflows and business applications powered by modern language models.";
    } else if (
      lowerText.includes("contact") ||
      lowerText.includes("email") ||
      lowerText.includes("team")
    ) {
      response =
        `You can contact the ${COMPANY_NAME} team at ${COMPANY_EMAIL} or use the Contact Us page on this website.`;
    } else if (
      lowerText.includes("service")
    ) {
      response =
        `${COMPANY_NAME} services include AI Application Development, Data Analytics, Power BI, AI Automation, Web Application Development, API Development and Cloud & AI Integration.`;
    }

    schedule(() => {
      addMessage("assistant", response);
    }, 350);
  };

  const handleReset = () => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
    const id = nextIdRef.current++;
    setMessages([
      {
        id,
        sender: "assistant",
        text: INITIAL_ASSISTANT_MESSAGE,
      },
    ]);

    setFollowUps([]);

    setInput("");
  };

  return (
    <>
      {/* =========================================
          FLOATING CHAT BUTTON
      ========================================== */}

      <Tooltip title={open ? "Close LogicoreOne Assist" : "Ask LogicoreOne Assist"}>
        <Box
          component={motion.div}
          whileHover={{
            scale: 1.07,
          }}
          whileTap={{
            scale: 0.94,
          }}
          sx={{
            position: "fixed",

            right: {
              xs: 18,
              md: 28,
            },

            bottom: {
              xs: 18,
              md: 28,
            },

            zIndex: 1400,
          }}
        >
          <IconButton
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close LogicoreOne Assist" : "Open LogicoreOne Assist"}
            aria-expanded={open}
            sx={{
              width: {
                xs: 58,
                md: 66,
              },

              height: {
                xs: 58,
                md: 66,
              },

              color: "#FFFFFF",

              background:
                "linear-gradient(135deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",

              boxShadow:
                "0 15px 40px rgba(37,99,235,0.40)",

              border:
                "1px solid rgba(255,255,255,0.20)",

              "&:hover": {
                background:
                  "linear-gradient(135deg, #1D4ED8 0%, #6D28D9 55%, #0891B2 100%)",
              },
            }}
          >
            <SmartToyOutlinedIcon
              sx={{
                fontSize: {
                  xs: 29,
                  md: 32,
                },
              }}
            />
          </IconButton>
        </Box>
      </Tooltip>

      {/* =========================================
          CHAT WINDOW
      ========================================== */}

      <AnimatePresence>
        {open && (
          <Paper
            component={motion.div}
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 25,
              scale: 0.96,
            }}
            transition={{
              duration: 0.22,
            }}
            elevation={0}
            sx={{
              position: "fixed",

              zIndex: 1500,

              overflow: "hidden",

              display: "flex",

              flexDirection: "column",

              right: {
                xs: 8,
                sm: 20,
                md: 28,
              },

              bottom: {
                xs: 8,
                sm: 20,
                md: 105,
              },

              width: {
                xs: "calc(100vw - 16px)",
                sm: 410,
              },

              height: {
                xs: "calc(100vh - 16px)",
                sm: 620,
              },

              maxHeight: {
                xs: "calc(100vh - 16px)",
                sm: "calc(100vh - 130px)",
              },

              borderRadius: {
                xs: 3,
                sm: 4,
              },

              backgroundColor: "background.paper",

              border: "1px solid",

              borderColor: "divider",

              boxShadow:
                "0 25px 80px rgba(2,6,23,0.30)",
            }}
          >
            {/* =====================================
                HEADER
            ====================================== */}

            <Box
              sx={{
                flexShrink: 0,

                px: 2.2,

                py: 2,

                display: "flex",

                alignItems: "center",

                gap: 1.5,

                color: "#FFFFFF",

                background:
                  "linear-gradient(115deg, #075985 0%, #2563EB 45%, #7C3AED 100%)",
              }}
            >
              <Avatar
                sx={{
                  width: 46,

                  height: 46,

                  color: "#FFFFFF",

                  background:
                    "rgba(255,255,255,0.16)",

                  border:
                    "1px solid rgba(255,255,255,0.25)",
                }}
              >
                <AutoAwesomeIcon />
              </Avatar>

              <Box
                sx={{
                  flexGrow: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,

                    fontSize: "1.08rem",

                    lineHeight: 1.2,
                  }}
                >
                  LogicoreOne Assist
                </Typography>

                <Box
                  sx={{
                    display: "flex",

                    alignItems: "center",

                    gap: 0.8,

                    mt: 0.4,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,

                      height: 8,

                      borderRadius: "50%",

                      backgroundColor: "#4ADE80",

                      boxShadow:
                        "0 0 10px rgba(74,222,128,0.8)",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: "0.78rem",

                      color:
                        "rgba(255,255,255,0.82)",
                    }}
                  >
                    AI Assistant
                  </Typography>
                </Box>
              </Box>

              <Tooltip title="Restart conversation">
                <IconButton
                  onClick={handleReset}
                  aria-label="Restart conversation"
                  sx={{
                    color: "#FFFFFF",
                  }}
                >
                  <RestartAltIcon />
                </IconButton>
              </Tooltip>

              <IconButton
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                sx={{
                  color: "#FFFFFF",
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            {/* =====================================
                MESSAGE AREA
            ====================================== */}

            <Box
              sx={{
                flexGrow: 1,

                overflowY: "auto",

                p: {
                  xs: 2,
                  sm: 2.5,
                },

                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "linear-gradient(180deg,#07111F,#0F172A)"
                    : "linear-gradient(180deg,#F8FAFC,#EEF2FF)",

                "&::-webkit-scrollbar": {
                  width: 5,
                },

                "&::-webkit-scrollbar-thumb": {
                  backgroundColor:
                    "rgba(100,116,139,0.35)",

                  borderRadius: 10,
                },
              }}
            >
              {messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: "flex",

                    justifyContent:
                      message.sender === "user"
                        ? "flex-end"
                        : "flex-start",

                    mb: 1.8,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "85%",

                      px: 2,

                      py: 1.4,

                      borderRadius:
                        message.sender === "user"
                          ? "18px 18px 4px 18px"
                          : "18px 18px 18px 4px",

                      background:
                        message.sender === "user"
                          ? "linear-gradient(135deg,#2563EB,#7C3AED)"
                          : "background.paper",

                      color:
                        message.sender === "user"
                          ? "#FFFFFF"
                          : "text.primary",

                      border:
                        message.sender === "assistant"
                          ? "1px solid"
                          : "none",

                      borderColor:
                        message.sender === "assistant"
                          ? "divider"
                          : "transparent",

                      boxShadow:
                        "0 7px 22px rgba(15,23,42,0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.92rem",

                        lineHeight: 1.65,
                      }}
                    >
                      {message.text}
                    </Typography>
                  </Box>
                </Box>
              ))}

              {/* Initial Quick Actions */}

              {messages.length === 1 && (
                <Box
                  sx={{
                    mt: 2,

                    display: "flex",

                    flexDirection: "column",

                    alignItems: "flex-end",

                    gap: 1,
                  }}
                >
                  {INITIAL_QUICK_ACTIONS.map(
                    (action) => (
                      <Button
                        key={action.id}
                        variant="outlined"
                        onClick={() =>
                          handleQuickAction(
                            action.label,
                            action.response,
                            action.followUps
                          )
                        }
                        endIcon={
                          <ArrowForwardIcon
                            sx={{
                              fontSize: 17,
                            }}
                          />
                        }
                        sx={{
                          justifyContent:
                            "space-between",

                          textAlign: "left",

                          borderRadius: 3,

                          px: 2,

                          py: 1,

                          textTransform: "none",

                          fontWeight: 600,

                          borderColor:
                            "rgba(37,99,235,0.40)",

                          backgroundColor:
                            "background.paper",

                          "&:hover": {
                            borderColor:
                              "primary.main",

                            transform:
                              "translateX(-3px)",
                          },

                          transition:
                            "transform 0.2s ease",
                        }}
                      >
                        {action.label}
                      </Button>
                    )
                  )}
                </Box>
              )}

              {/* Follow-up buttons */}

              {followUps.length > 0 && (
                <Box
                  sx={{
                    display: "flex",

                    flexWrap: "wrap",

                    gap: 1,

                    mt: 2,
                  }}
                >
                  {followUps.map((item) => (
                    <Button
                      key={item}
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        handleFollowUp(item)
                      }
                      sx={{
                        borderRadius: 10,

                        textTransform: "none",

                        fontSize: "0.78rem",

                        fontWeight: 600,
                      }}
                    >
                      {item}
                    </Button>
                  ))}
                </Box>
              )}

              <Box ref={messagesEndRef} />
            </Box>

            {/* =====================================
                INPUT AREA
            ====================================== */}

            <Box
              sx={{
                flexShrink: 0,

                p: 1.5,

                backgroundColor:
                  "background.paper",

                borderTop: "1px solid",

                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  display: "flex",

                  alignItems: "flex-end",

                  gap: 1,
                }}
              >
                <TextField
                  fullWidth
                  multiline
                  maxRows={4}
                  slotProps={{ htmlInput: { maxLength: 500 } }}
                  value={input}
                  placeholder="Ask LogicoreOne Assist..."
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey
                    ) {
                      event.preventDefault();

                      handleSend();
                    }
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />

                <IconButton
                  onClick={handleSend}
                  disabled={!input.trim()}
                  aria-label="Send message"
                  sx={{
                    width: 46,

                    height: 46,

                    color: "#FFFFFF",

                    flexShrink: 0,

                    background:
                      "linear-gradient(135deg,#2563EB,#7C3AED)",

                    "&:hover": {
                      background:
                        "linear-gradient(135deg,#1D4ED8,#6D28D9)",
                    },

                    "&.Mui-disabled": {
                      color:
                        "rgba(255,255,255,0.55)",

                      background:
                        "rgba(100,116,139,0.35)",
                    },
                  }}
                >
                  <SendRoundedIcon />
                </IconButton>
              </Box>

              <Typography
                sx={{
                  textAlign: "center",

                  color: "text.secondary",

                  fontSize: "0.68rem",

                  mt: 1,
                }}
              >
                LogicoreOne AI Assistant
              </Typography>
            </Box>
          </Paper>
        )}
      </AnimatePresence>
    </>
  );
}

export default LogicoreAssist;