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
    OffersBoxSx,
    OfferCardSx, OfferTitleSx, OfferDetailSx, ButtonBoxSx, ButtonSx
} from "./ProfessorOffersPage.styles";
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
import dayjs from "dayjs";
import axios from "axios";

const ProfessorOffersPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const userIdFromUrl = queryParams.get('id');
    const loggedInUserId = localStorage.getItem("professorId");

    const [open, setOpen] = useState(false);
    const [severity, setSeverity] = useState("")
    const [message, setMessage] = useState("");
    const handleCloseSnackbar = () => {
        setOpen(false);
    };

    const handleNavClick = (route: string) => {
        const path = route.toLowerCase();
        if(path === "home"){
            navigate(`/professor?id=${loggedInUserId}`, {state: location.state});
        } else if (path === "courses") {
            const stateData = { professor: location.state, searchValue: "" };
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: location.state});
        }
    };
    const [searchValue, setSearchValue] = useState("");
    const handleSearchClick = () => {
        const stateData = { professor: location.state, searchValue: searchValue };
        navigate(`/professor/courses?id=${loggedInUserId}`, {state: stateData});
    };
    const handleNavSignOut = useCallback(() => {
        localStorage.setItem('auth', 'false');
        localStorage.removeItem('professorId');
        localStorage.removeItem('token');
        navigate('/signin');
    }, [navigate]);
    useEffect(() => {
        // If the clientId in the URL doesn't match the logged-in clientId, log out
        if (!loggedInUserId || userIdFromUrl !== loggedInUserId) {
            handleNavSignOut();
        } else {
            axios.get(`http://localhost:5000/api/professor/GetOffersByProfessorId/${loggedInUserId}`, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOffers(response.data);
            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
                setOffers([]);
            });
        }
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const handleCreate = () => {
        navigate(`/professor/offers/create?id=${loggedInUserId}`, {state: location.state});
    };
    const handleUpdate = () => {
        if(!selectedOffer){
            setOpen(true);
            setSeverity("warning");
            setMessage("No offer selected.");
        } else {
            const stateData = {professor: location.state, offer: selectedOffer};
            navigate(`/professor/offers/update?id=${loggedInUserId}`, {state: stateData});
        }
    };
    const handleDelete = async () => {
        if (!selectedOffer) {
            setOpen(true);
            setSeverity("warning");
            setMessage("No offer selected.");
        } else {
            await axios.delete(`http://localhost:5000/api/professor/DeleteOffer/${selectedOffer.id}`, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    setSelectedOffer(null);
                    axios.get(`http://localhost:5000/api/professor/GetOffersByProfessorId/${loggedInUserId}`, {
                        headers: {
                            "content-type": "application/json",
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }).then((response: any) => {
                        setOffers(response.data);
                    }).catch((error: any) => {
                        setOpen(true);
                        setSeverity("error");
                        setMessage(error.response.data.message);
                        setOffers([]);
                    });
                }, 1000);

            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };

    const [offers, setOffers] = useState([]);
    const [selectedOffer, setSelectedOffer] = useState(null);
    const handleClickOffer = (offer) => {
        if(selectedOffer && selectedOffer.id === offer.id){
            setSelectedOffer(null);
        } else {
            setSelectedOffer(offer);
        }
    };

    return (
        <div className="professorOffersPage" style={DivStyle}>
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
                            const route = label.toLowerCase() === "home" ? "/professor" : `/professor/${label.toLowerCase()}`;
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
            <Box sx={CenterBoxSx}>
                <Box sx={ButtonBoxSx}>
                    <Button sx={ButtonSx} onClick={handleCreate}>Create</Button>
                    <Button sx={ButtonSx} onClick={handleUpdate}>Update</Button>
                    <Button sx={ButtonSx} onClick={handleDelete}>Delete</Button>
                </Box>
                <Box sx={OffersBoxSx}>
                    {offers.map((offer) => (
                        <Box
                            key={offer.id}
                            sx={{
                                ...OfferCardSx,
                                ...(selectedOffer?.id === offer.id && {
                                    backgroundColor: "#9747FF80"
                                })
                            }}
                            onClick={() => handleClickOffer(offer)}
                        >
                            <Typography sx={OfferTitleSx}>{offer.course.title}</Typography>
                            <Typography sx={OfferDetailSx}>Description: {offer.course.description}</Typography>
                            <Typography sx={OfferDetailSx}>Domain of interest: {offer.course.domainOfInterest}</Typography>
                            <Typography sx={OfferDetailSx}>Period: {dayjs(offer.course.startDate).format("MM/DD/YYYY")} – {dayjs(offer.course.endDate).format("MM/DD/YYYY")}</Typography>
                            <Typography sx={OfferDetailSx}>Sessions number: {offer.course.sessionsNumber}</Typography>
                            <Typography sx={OfferDetailSx}>
                                Price:&nbsp;
                                <span style={{ color: "#FF0000" }}>{offer.course.price}</span>
                                &nbsp;<span style={{ color: "#FFFFFF" }}>→</span>&nbsp;
                                <span style={{ color: "#00FF00" }}>{offer.newPrice}</span>
                            </Typography>
                            <Typography sx={OfferDetailSx}>Disponibility: {offer.course.availability}</Typography>
                            <Typography sx={OfferDetailSx}>Languages: {offer.course.languages}</Typography>
                        </Box>
                    ))}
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

export default ProfessorOffersPage;