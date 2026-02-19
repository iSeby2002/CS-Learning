import React, {useState} from "react";
import {
    EmailImageStyle,
    PhoneImageStyle,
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
    NavbarCenterSx, ContactBoxSx,
    TitleTypoSx, ImageBoxSx, ContactItemBoxSx, ContactTextSx, ContactImageStyle
} from "./ContactPage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import EmailImage from "../../../commons/images/email.png";
import PhoneImage from "../../../commons/images/phone.png";
import ContactImage from "../../../commons/images/contact.png";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";

const ContactPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate("/");
        } else if (path === "courses") {
            navigate(`/${path}`, {state: ""});
        } else {
            navigate(`/${path}`);
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        navigate(`/courses`, {state: searchValue});
    };
    const handleNavSignIn = () => {
        navigate("/signin");
    };

    return (
        <div className="contactPage" style={DivStyle}>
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
                <Box sx={ContactBoxSx}>
                    <Typography sx={TitleTypoSx}>
                        Contact Us
                    </Typography>

                    {/* Email */}
                    <Box sx={ContactItemBoxSx}>
                        <img src={EmailImage} alt="EmailImage" style={EmailImageStyle} />
                        <Typography sx={ContactTextSx}>damiansebastian2002@gmail.com</Typography>
                    </Box>

                    {/* Phone */}
                    <Box sx={ContactItemBoxSx}>
                        <img src={PhoneImage} alt="PhoneImage" style={PhoneImageStyle} />
                        <Typography sx={ContactTextSx}>+40770994687</Typography>
                    </Box>
                </Box>
                <Box sx={ImageBoxSx}>
                    <img src={ContactImage} alt="ContactImage" style={ContactImageStyle}/>
                </Box>
            </Box>
        </div>
    );
}

export default ContactPage;