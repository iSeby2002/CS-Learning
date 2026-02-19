import React, {useState} from "react";
import {
    AuthBoxSx, AuthImageStyle, ButtonSx,
    CenterBoxSx,
    DivStyle,
    ImageBoxSx,
    NavbarBoxSx,
    TextFieldSx,
    TitleTypoSx,
    NavbarLeftSx, LogoTextSx, NavLinksSx, NavButtonSx,
    SearchBoxSx, SearchInputSx, SignInButtonSx, SearchIconButtonSx, NavbarCenterSx
} from "./SingInPage.styles";
import {Box, Button, IconButton, InputBase, TextField, Typography} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import AuthImage from "../../../commons/images/auth.jpg";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import axios from "axios";

const SignInPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [open, setOpen] = useState(false);
    const [severity, setSeverity] = useState("")
    const [message, setMessage] = useState("");
    const handleCloseSnackbar = () => {
        setOpen(false);
    };

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate("/");
        }else {
            navigate(`/${path}`);
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        console.log("Search value:", searchValue);
    };
    const handleNavSignIn = () => {
        navigate("/signin");
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [wrongEmailFormat, setWrongEmailFormat] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignIn = async () => {
        if (email === "" || password === "") {
            setOpen(true);
            setSeverity("warning");
            setMessage("All fields are required.");
        } else if (wrongEmailFormat) {
            setOpen(true);
            setSeverity("warning");
            setMessage("E-mail must match e-mail format.");
        } else {
            const user = {
                email: email,
                password: password
            }

            await axios.post(`http://localhost:5000/api/SignIn`, user, {
                headers: {
                    "content-type": "application/json"
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    localStorage.setItem('auth', 'true');
                    localStorage.setItem("token", response.data.token);
                    if (response.data.user.role === "student") {
                        localStorage.setItem('studentId', response.data.user.id);
                        navigate(`/student?id=${response.data.user.id}`, {state: response.data.user});
                    } else {
                        localStorage.setItem('professorId', response.data.user.id);
                        navigate(`/professor?id=${response.data.user.id}`, {state: response.data.user});
                    }
                }, 1000);

            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };

    const handleSignUp = () => {
        navigate("/signup");
    };

    return (
        <div className="singInPage" style={DivStyle}>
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
                            const route = label.toLowerCase() === "home" ? "/" : `/${label.toLowerCase()}`;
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
                <Button sx={SignInButtonSx} onClick={handleNavSignIn}>Sign in</Button>
            </Box>
            <Box sx={CenterBoxSx}>
                <Box sx={ImageBoxSx}>
                    <img src={AuthImage} alt="AuthImage" style={AuthImageStyle} />
                </Box>
                <Box sx={AuthBoxSx}>
                    <Typography sx={TitleTypoSx}>
                        Sign in to your account
                    </Typography>
                    <TextField
                        id="emailField"
                        label="E-mail"
                        name="emailField"
                        required
                        value={email}
                        variant="standard"
                        onChange={(e) => {
                            const inputEmail = e.target.value;
                            setEmail(inputEmail);

                            if (inputEmail === "") {
                                setWrongEmailFormat(false);
                            } else if (!emailRegex.test(inputEmail)) {
                                setWrongEmailFormat(true);
                            } else {
                                setWrongEmailFormat(false);
                            }
                        }}
                        error={wrongEmailFormat}
                        helperText={wrongEmailFormat ? "Incorrect e-mail format." : " "}
                        sx={{...TextFieldSx, marginTop: "10%"}}
                    />
                    <TextField
                        id="passwordField"
                        type="password"
                        label="Password"
                        name="passwordField"
                        required
                        value={password}
                        variant="standard"
                        onChange={(e) => setPassword(e.target.value)}
                        sx={{...TextFieldSx, marginTop: "3%"}}
                    />
                    <Button sx={{...ButtonSx, marginTop: "15%"}} onClick={handleSignIn}>
                        Sign In
                    </Button>
                    <Button sx={{...ButtonSx, marginTop: "2%"}} onClick={handleSignUp}>
                        Sign Up
                    </Button>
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

export default SignInPage;