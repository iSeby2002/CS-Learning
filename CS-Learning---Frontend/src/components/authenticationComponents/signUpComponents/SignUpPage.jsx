import React, {useState} from "react";
import {
    AuthBoxSx,
    AuthImageStyle,
    ButtonSx,
    CenterBoxSx,
    DivStyle,
    ImageBoxSx,
    NavbarBoxSx,
    TextFieldSx,
    TitleTypoSx,
    NavbarLeftSx,
    LogoTextSx,
    NavLinksSx,
    NavButtonSx,
    SearchBoxSx,
    SearchInputSx,
    SignInButtonSx,
    SearchIconButtonSx,
    NavbarCenterSx,
    BodyTypoSx, RadioButtonSx
} from "./SignUpPage.styles";
import {
    Box,
    Button,
    FormControl, FormControlLabel,
    IconButton,
    InputBase, Radio,
    RadioGroup,
    TextField,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import AuthImage from "../../../commons/images/auth.jpg";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import axios from "axios";

function RadioButtonsGroup({ role, setRole }) {
    return (
        <FormControl style={{marginTop: "3%", width: "40%"}}>
            <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                value={role}
                name="radio-buttons-group"
                onChange={(e) => setRole(e.target.value)}
            >
                <FormControlLabel value="student" control={<Radio sx={RadioButtonSx}/>} label="Student" />
                <FormControlLabel value="professor" control={<Radio sx={RadioButtonSx}/>} label="Professor" />
            </RadioGroup>
        </FormControl>
    );
}

const SignUpPage = () => {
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

    const [name, setName] = useState("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [wrongEmailFormat, setWrongEmailFormat] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [wrongConfirmPassword, setWrongConfirmPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("student");
    const [language, setLanguage] = useState("");

    const handleSignUp = async () => {
        if (name === "" || email === "" || password === "" || confirmPassword === "" || role === "" || language === "") {
            setOpen(true);
            setSeverity("warning");
            setMessage("All fields are required.");
        } else if (wrongEmailFormat) {
            setOpen(true);
            setSeverity("warning");
            setMessage("E-mail must match e-mail format.");
        } else if (wrongConfirmPassword) {
            setOpen(true);
            setSeverity("warning");
            setMessage("Confirm password do not match.");
        } else {
            const user = {
                name: name,
                email: email,
                password: password,
                confirmPassword: confirmPassword,
                role: role,
                language: language
            };

            await axios.post(`http://localhost:5000/api/SignUp`, user, {
                headers: {
                    "content-type": "application/json"
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    navigate(`/signin`);
                }, 1000);

            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };

    const handleAlreadyHaveAnAccount = () => {
        navigate("/signin");
    };

    return (
        <div className="singUpPage" style={DivStyle}>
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
                <Box sx={AuthBoxSx}>
                    <Typography sx={TitleTypoSx}>
                        Sign up your account
                    </Typography>
                    <TextField
                        id="nameField"
                        label="Name"
                        name="nameField"
                        required
                        value={name}
                        variant="standard"
                        onChange={(e) => setName(e.target.value)}
                        sx={{...TextFieldSx, marginTop: "4%"}}
                    />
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
                        sx={{...TextFieldSx, marginTop: "3%"}}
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
                    <TextField
                        id="confirmPasswordField"
                        type="password"
                        label="Confirm Password"
                        name="confirmPasswordField"
                        required
                        value={confirmPassword}
                        variant="standard"
                        onChange={(e) => {
                            const inputConfirmPassword = e.target.value;
                            setConfirmPassword(inputConfirmPassword);
                            if (inputConfirmPassword === "") {
                                setWrongConfirmPassword(false);
                            } else if (!(password === inputConfirmPassword)) {
                                setWrongConfirmPassword(true);
                            } else {
                                setWrongConfirmPassword(false);
                            }
                        }}
                        error={wrongConfirmPassword}
                        helperText={wrongConfirmPassword ? "Incorrect confirm password." : " "}
                        sx={{...TextFieldSx, marginTop: "3%"}}
                    />
                    <TextField
                        id="languageField"
                        label="Language"
                        name="languageField"
                        required
                        value={language}
                        variant="standard"
                        onChange={(e) => setLanguage(e.target.value)}
                        sx={{...TextFieldSx, marginTop: "3%"}}
                    />
                    <RadioButtonsGroup role={role} setRole={setRole} />
                    <Button sx={{...ButtonSx, marginTop: "2%"}} onClick={handleSignUp}>
                        Sign Up
                    </Button>
                    <Typography sx={BodyTypoSx} onClick={handleAlreadyHaveAnAccount}>
                        Already have an account?
                    </Typography>
                </Box>
                <Box sx={ImageBoxSx}>
                    <img src={AuthImage} alt="AuthImage" style={AuthImageStyle} />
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

export default SignUpPage;