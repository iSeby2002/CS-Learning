import React, {useCallback, useEffect, useState} from "react";
import {
    CenterBoxSx,
    DivStyle,
    NavbarBoxSx,
    NavbarLeftSx,
    LogoTextSx,
    NavLinksSx,
    NavButtonSx,
    SearchBoxSx,
    SearchInputSx,
    SignInButtonSx,
    SearchIconButtonSx,
    NavbarCenterSx,
    ButtonSx,
    TextFieldSx, ChatBoxSx, MessageSx, LowerBoxSx, UpperBoxSx, LoadingBoxSx
} from "./StudentChatbotPage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import { marked } from "marked";
import parse from "html-react-parser";

const TypingDots = () => {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            <span className="dot">.</span>
            <span className="dot">.</span>
            <span className="dot">.</span>
            <style>
                {`
                .dot {
                    animation: blink 1.4s infinite;
                    font-size: 24px;
                }

                .dot:nth-of-type(2) {
                    animation-delay: 0.2s;
                }
                .dot:nth-of-type(3) {
                    animation-delay: 0.4s;
                }

                @keyframes blink {
                    0% { opacity: 0; }
                    50% { opacity: 1; }
                    100% { opacity: 0; }
                }
                `}
            </style>
        </Box>
    );
};

const StudentChatbotPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const userIdFromUrl = queryParams.get('id');
    const loggedInUserId = localStorage.getItem("studentId");

    const [open, setOpen] = useState(false);
    const [severity, setSeverity] = useState("")
    const [message, setMessage] = useState("");
    const handleCloseSnackbar = () => {
        setOpen(false);
    };

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/student?id=${loggedInUserId}`, {state: location.state});
        } else if (path === "courses") {
            const stateData = { student: location.state, searchValue: "" };
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/student/${path}?id=${loggedInUserId}`, {state: location.state});
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = {student: location.state, searchValue: searchValue};
        navigate(`/student/courses?id=${loggedInUserId}`, {state: stateData});
    };
    const handleNavSignOut = useCallback(() => {
        localStorage.setItem('auth', 'false');
        localStorage.removeItem('studentId');
        localStorage.removeItem('token');
        navigate('/signin');
    }, [navigate]);
    useEffect(() => {
        // If the clientId in the URL doesn't match the logged-in clientId, log out
        if (!loggedInUserId || userIdFromUrl !== loggedInUserId) {
            handleNavSignOut();
        }
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const handleBack = () => {
        navigate(`/student?id=${loggedInUserId}`, {state: location.state});
    };

    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState("");
    const handleNewMessage = async () => {
        if (messageText.trim() === "") {
            setOpen(true);
            setSeverity("warning");
            setMessage("You must enter a message.");
        } else {
            const newUserMessage = {type: "request", message: messageText};
            setMessages(prev => [...prev, newUserMessage]);
            setMessageText("");
            setIsLoading(true);
            try {
                const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer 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`,
                        "HTTP-Referer": "http://localhost:3000",
                        "X-Title": "CS-Learning",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        model: "deepseek/deepseek-r1-zero:free",
                        messages: [{ role: "user", content: messageText }]
                    })
                });

                const data = await res.json();
                const botReply = data?.choices?.[0]?.message?.content || "Sorry, no response received.";
                const cleanedReply = cleanLatex(botReply);
                setMessages(prev => [...prev, { type: "response", message: cleanedReply }]);

            } catch (error) {
                setOpen(true);
                setSeverity("error");
                setMessage("Failed to get response from chatbot.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    const [isLoading, setIsLoading] = useState(false);

    const renderMarkdown = (text) => {
        const html = marked.parse(text);
        return parse(html);
    };

    const cleanLatex = (text) => {
        return text.replace(/\\boxed{([^}]*)}/g, "$1");
    };

    return (
        <div className="studentChatbotPage" style={DivStyle}>
            <Box sx={NavbarBoxSx}>
                {/* Left: Logo + Nume */}
                <Box sx={NavbarLeftSx}>
                    <img src={LogoImage} alt="Logo" style={{ height: "45px", borderRadius: "14px" }} />
                    <Typography sx={LogoTextSx}>CS-Learning</Typography>
                </Box>
                {/* Center: Nav buttons + Search */}
                <Box sx={NavbarCenterSx}>
                    <Box sx={NavLinksSx}>
                        {["Home", "Courses", "Offers", "Contact"].map((label) => {
                            const route = label.toLowerCase() === "home" ? "/student" : `/student/${label.toLowerCase()}`;
                            const isActive = location.pathname === route;

                            return (
                                <Button
                                    key={label}
                                    sx={{
                                        ...NavButtonSx,
                                        ...(isActive && { backgroundColor: "#212329" }) // ✅ stil activ
                                    }}
                                    onClick={() => handleNavClick(label)}
                                >
                                    {label}
                                </Button>
                            );
                        })}
                    </Box>
                    <Box sx={SearchBoxSx}>
                        <InputBase
                            placeholder="Search"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            sx={SearchInputSx}
                        />
                        <IconButton onClick={handleSearchClick} sx={SearchIconButtonSx}>
                            <img
                                src={SearchImage}
                                alt="SearchImage"
                                style={{ height: "20px", width: "20px" }}
                            />
                        </IconButton>
                    </Box>
                </Box>
                {/* Right: Sign In */}
                <Button sx={SignInButtonSx} onClick={handleNavSignOut}>Sign out</Button>
            </Box>
            <Box sx={UpperBoxSx}>
                <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
            </Box>
            <Box sx={CenterBoxSx}>
                <Box sx={ChatBoxSx}>
                    {messages.map((msg, index) => (
                        <Box
                            key={index}
                            sx={{
                                ...MessageSx,
                                alignSelf: msg.type === "request" ? "flex-end" : "flex-start",
                                border: msg.type === "request" ? "3px solid #607AF1" : "3px solid #9747FF"
                            }}
                        >
                            <Box sx={{ wordBreak: "break-word", overflowWrap: "break-word", hyphens: "auto" }}>
                                {renderMarkdown(msg.message)}
                            </Box>
                        </Box>
                    ))}
                    {isLoading && (
                        <Box sx={{...MessageSx, ...LoadingBoxSx}}>
                            <TypingDots />
                        </Box>
                    )}
                </Box>
                <Box sx={LowerBoxSx}>
                    <InputBase
                        placeholder="Text here"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        sx={TextFieldSx}
                    />
                    <Button sx={ButtonSx} onClick={handleNewMessage}>Send</Button>
                </Box>
            </Box>
            <CustomizedSnackbars
                open={open}
                severity={severity}
                message={message}
                onClose={handleCloseSnackbar}
            />
        </div>
    );
}

export default StudentChatbotPage;