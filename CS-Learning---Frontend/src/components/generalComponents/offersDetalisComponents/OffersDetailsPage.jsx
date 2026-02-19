import React, {useState} from "react";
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
    CourseBoxSx,
    ButtonSx,
    CourseTitleTypoSx, CourseDetaileTypoSx, UpperBoxSx
} from "./OffersDetailsPage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import dayjs from "dayjs";

const OffersDetailsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/`);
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
        navigate(`/signin`);
    };

    const handleBack = () => {
        navigate(`/offers`);
    };

    return (
        <div className="offersDetailsPage" style={DivStyle}>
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
            <Box sx={UpperBoxSx}>
                <Button sx={ButtonSx} onClick={handleBack}>Back</Button>
            </Box>
            <Box sx={CenterBoxSx}>
                <Box sx={CourseBoxSx}>
                    <Typography sx={CourseTitleTypoSx}>{location.state.course.title}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Description: {location.state.course.description}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Domain of interest: {location.state.course.domainOfInterest}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Period: {dayjs(location.state.course.startDate).format("MM/DD/YYYY")} – {dayjs(location.state.course.endDate).format("MM/DD/YYYY")}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Sessions number: {location.state.course.sessionsNumber}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>
                        Price:&nbsp;
                        <span style={{ color: "#FF0000" }}>{location.state.course.price}</span>
                        &nbsp;<span style={{ color: "#FFFFFF" }}>→</span>&nbsp;
                        <span style={{ color: "#00FF00" }}>{location.state.newPrice}</span>
                    </Typography>
                    <Typography sx={CourseDetaileTypoSx}>Disponibility: {location.state.course.availability}</Typography>
                    <Typography sx={CourseDetaileTypoSx}>Languages: {location.state.course.languages}</Typography>
                </Box>
            </Box>
        </div>
    );
}

export default OffersDetailsPage;