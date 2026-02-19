import React, {useEffect, useState} from "react";
import {
    HomepageImageStyle,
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
    NavbarCenterSx, TitleTextSx, CoordBoxSx
} from "./HomePage.styles";
import {
    Box,
    Button,
    IconButton,
    InputBase,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import HomepageImage from "../../../commons/images/homepage.jpg";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";

const HomePage = () => {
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

    const [coords, setCoords] = useState(null);
    const [locationDetails, setLocationDetails] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;

                    setCoords({ lat: latitude, lng: longitude });
                    localStorage.setItem("userCoords", JSON.stringify({ lat: latitude, lng: longitude }));

                    try {
                        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                        const data = await res.json();
                        const city = data.address.city || data.address.town || data.address.village || "Unknown city";
                        const country = data.address.country || "Unknown country";
                        setLocationDetails({ city, country });
                        localStorage.setItem("userLocation", JSON.stringify({ city: city, country: country }));
                    } catch (error) {
                        console.error("Error reverse geocoding:", error);
                    }
                },
                (error) => {
                    console.error("Error geolocation:", error);
                }
            );
        }
    }, []);

    return (
        <div className="homePage" style={DivStyle}>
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
                <img src={HomepageImage} alt="HomepageImage" style={HomepageImageStyle} />
                <Typography sx={TitleTextSx}>Welcome</Typography>
                {coords && (
                    <Box sx={CoordBoxSx}>
                        <div><strong>Lat:</strong> {coords.lat.toFixed(4)}</div>
                        <div><strong>Lng:</strong> {coords.lng.toFixed(4)}</div>
                        {locationDetails && (
                            <div style={{ marginTop: "5px", color: "#FFFFFF" }}>
                                {locationDetails.city}, {locationDetails.country}
                            </div>
                        )}
                    </Box>
                )}
            </Box>
        </div>
    );
}

export default HomePage;