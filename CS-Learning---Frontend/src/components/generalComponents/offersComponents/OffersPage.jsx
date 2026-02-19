import React, {useEffect, useState} from "react";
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
    FilterBoxSx,
    ApplyFilterButtonSx,
    CalendarSx,
    OutlinedInputSx,
    MenuItemSx,
    OffersBoxSx,
    OfferCardSx, OfferTitleSx, OfferDetailSx,
} from "./OffersPage.styles";
import {
    Box,
    Button, FormControl,
    IconButton,
    InputBase, InputLabel, MenuItem, OutlinedInput, Select,
    Typography
} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";
import CustomizedSnackbars from "../../../commons/CustomizedSnackbars";
import LogoImage from "../../../commons/images/favicon.ico";
import SearchImage from "../../../commons/images/search.png";
import CalendarImage from "../../../commons/images/calendar.png";
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import axios from "axios";

const themeCalendar = createTheme({
    components: {
        MuiPickersDay: {
            styleOverrides: {
                root: {
                    '&.Mui-selected': {
                        backgroundColor: '#9747FF',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#9747FF'
                        }
                    },
                    '&:hover': {
                        backgroundColor: '#607AF1',
                        color: '#fff'
                    },
                }
            }
        }
    }
});

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};

function getStyles(domain, domainOfInterest, theme) {
    return {
        fontWeight: domainOfInterest.includes(domain)
            ? theme.typography.fontWeightMedium
            : theme.typography.fontWeightRegular,
    };
}

const OffersPage = () => {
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
    useEffect(() => {
        axios.get(`http://localhost:5000/api/GetOffers`, {
            headers: {
                "content-type": "application/json"
            }
        }).then((response: any) => {
            setOffers(response.data);
            setFilteredOffers(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
            setOffers([]);
        });
        axios.get(`http://localhost:5000/api/GetOffersDomainsOfInterest`, {
            headers: {
                "content-type": "application/json"
            }
        }).then((response: any) => {
            setDomainsOfInterest(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
            setDomainsOfInterest([]);
        });
    }, []);

    const [offers, setOffers] = useState([]);
    const [filteredOffers, setFilteredOffers] = useState([]);
    const [domainsOfInterest, setDomainsOfInterest] = useState([]);
    const theme = useTheme();

    const [startDateValue, setStartDateValue] = useState(null);
    const [endDateValue, setEndDateValue] = useState(null);
    const [domainOfInterest, setDomainOfInterest] = useState("");

    const handleApplyFilter = async () => {
        const filterOptions = {
            startDate: startDateValue ? startDateValue.toDate() : null,
            endDate: endDateValue ? endDateValue.toDate() : null,
            domainOfInterest: domainOfInterest,
        }

        await axios.post(`http://localhost:5000/api/FilterOffers`, filterOptions, {
            headers: {
                "content-type": "application/json"
            }
        }).then((response: any) => {
            setFilteredOffers(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
        });
    };
    const handleResetFilter = () => {
        setStartDateValue();
        setEndDateValue();
        setDomainOfInterest("");
        setFilteredOffers(offers);
    };

    const handleClickOffer = (offer) => {
        navigate(`/offers/details`, {state: offer});
    };

    return (
        <div className="offersPage" style={DivStyle}>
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
                <Box sx={FilterBoxSx}>
                    {/* Left: Start Date, End Date, Combo Box */}
                    <Box sx={NavbarLeftSx}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <ThemeProvider theme={themeCalendar}>
                                <DatePicker
                                    label="Start date"
                                    value={startDateValue}
                                    onChange={(newValue) => setStartDateValue(newValue)}
                                    slots={{
                                        openPickerIcon: () => (
                                            <img src={CalendarImage} alt="Calendar Icon" style={{ width: 24, height: 24 }} />
                                        )
                                    }}
                                    slotProps={{
                                        textField: {
                                            variant: "outlined",
                                            sx: CalendarSx
                                        }
                                    }}
                                />
                            </ThemeProvider>
                            <ThemeProvider theme={themeCalendar}>
                                <DatePicker
                                    label="End date"
                                    value={endDateValue}
                                    onChange={(newValue) => setEndDateValue(newValue)}
                                    slots={{
                                        openPickerIcon: () => (
                                            <img src={CalendarImage} alt="Calendar Icon" style={{ width: 24, height: 24 }} />
                                        )
                                    }}
                                    slotProps={{
                                        textField: {
                                            variant: "outlined",
                                            sx: CalendarSx
                                        }
                                    }}
                                />
                            </ThemeProvider>
                        </LocalizationProvider>
                        <FormControl sx={{ m: 1, width: 300 }}>
                            <InputLabel
                                id="demo-multiple-domainOfInterest-label"
                                sx={{
                                    color: domainOfInterest.length === 0 ? "#7D7D7D" : "#000000",
                                    "&.Mui-focused": {
                                        color: "#000000"
                                    }
                                }}
                            >
                                Choose Domain of Interest
                            </InputLabel>
                            <Select
                                labelId="demo-multiple-domainOfInterest-label"
                                id="demo-multiple-domainOfInterest"
                                value={domainOfInterest}
                                onChange={(e) => setDomainOfInterest(e.target.value)}
                                input={
                                    <OutlinedInput
                                        label="Domain Of Interest"
                                        sx={{
                                            ...OutlinedInputSx,
                                            color: domainOfInterest.length === 0 ? "#7D7D7D" : "#000000"
                                        }}
                                    />
                                }
                                MenuProps={MenuProps}
                                variant="outlined"
                            >
                                {domainsOfInterest.map((domain) => (
                                    <MenuItem
                                        key={domain}
                                        value={domain}
                                        style={getStyles(domain, domainsOfInterest, theme)}
                                        sx={MenuItemSx}
                                    >
                                        {domain}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                    {/* Right: Apply filters */}
                    <Box sx={NavbarLeftSx}>
                        <Button sx={ApplyFilterButtonSx} onClick={handleApplyFilter}>Apply filters</Button>
                        <Button sx={ApplyFilterButtonSx} onClick={handleResetFilter}>Reset filters</Button>
                    </Box>
                </Box>
                <Box sx={OffersBoxSx}>
                    {filteredOffers.map((offer) => (
                        <Box key={offer.id} sx={OfferCardSx} onClick={() => handleClickOffer(offer)}>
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

export default OffersPage;