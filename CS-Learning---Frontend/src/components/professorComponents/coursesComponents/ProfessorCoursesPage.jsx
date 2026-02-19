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
    ButtonBoxSx,
    ButtonSx,
    CoursesBoxSx,
    CourseCardSx, CourseTitleSx, CourseDetailSx,
} from "./ProfessorCoursesPage.styles";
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

const ProfessorCoursesPage = () => {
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
            navigate(`/professor?id=${loggedInUserId}`, {state: location.state.professor});
        } else if (path === "courses") {
            const stateData = { professor: location.state.professor, searchValue: "" };
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: stateData});
        } else {
            navigate(`/professor/${path}?id=${loggedInUserId}`, {state: location.state.professor});
        }
    };
    const [searchValue, setSearchValue] = useState(location.state.searchValue? location.state.searchValue : "");
    const handleSearchClick = async () => {
        const filterOptions = { searchValue: searchValue }

        await axios.post(`http://localhost:5000/api/professor/GetCoursesByProfessorId/${loggedInUserId}`, filterOptions, {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }).then((response: any) => {
            setCourses(response.data);
        }).catch((error: any) => {
            setOpen(true);
            setSeverity("error");
            setMessage(error.response.data.message);
            setCourses([]);
        });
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
            handleSearchClick();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userIdFromUrl, loggedInUserId, handleNavSignOut]);

    const handleCreate = () => {
        navigate(`/professor/courses/create?id=${loggedInUserId}`, {state: location.state});
    };
    const handleUpdate = async () => {
        if(!selectedCourse){
            setOpen(true);
            setSeverity("warning");
            setMessage("No course selected.");
        } else {
            const stateData = {professor: location.state, course: selectedCourse};
            navigate(`/professor/courses/update?id=${loggedInUserId}`, {state: stateData});
        }
    };
    const handleDelete = async () => {
        if (!selectedCourse) {
            setOpen(true);
            setSeverity("warning");
            setMessage("No course selected.");
        } else {
            await axios.delete(`http://localhost:5000/api/professor/DeleteCourse/${selectedCourse.id}`, {
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }).then((response: any) => {
                setOpen(true);
                setSeverity("success");
                setMessage(response.data.message);

                setTimeout(() => {
                    setSelectedCourse(null);
                    axios.get(`http://localhost:5000/api/professor/GetCoursesByProfessorId/${loggedInUserId}`, {
                        headers: {
                            "content-type": "application/json",
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }).then((response: any) => {
                        setCourses(response.data);
                    }).catch((error: any) => {
                        setOpen(true);
                        setSeverity("error");
                        setMessage(error.response.data.message);
                        setCourses([]);
                    });
                }, 1000);

            }).catch((error: any) => {
                setOpen(true);
                setSeverity("error");
                setMessage(error.response.data.message);
            });
        }
    };
    const handleEnrollments = () => {
        navigate(`/professor/enrollments?id=${loggedInUserId}`, {state: location.state});
    };
    const handleStatistics = () => {
        navigate(`/professor/statistics?id=${loggedInUserId}`, {state: location.state});
    };

    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const handleClickCourse = (course) => {
        if(selectedCourse && selectedCourse.id === course.id){
            setSelectedCourse(null);
        } else {
            setSelectedCourse(course);
        }
    };

    return (
        <div className="professorCoursesPage" style={DivStyle}>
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
                    <Button sx={ButtonSx} onClick={handleEnrollments}>Enrollments</Button>
                    <Button sx={ButtonSx} onClick={handleStatistics}>Statistics</Button>
                </Box>
                <Box sx={CoursesBoxSx}>
                    {courses.map((course) => (
                        <Box
                            key={course.id}
                            sx={{
                                ...CourseCardSx,
                                ...(selectedCourse?.id === course.id && {
                                    backgroundColor: "#9747FF80"
                                })
                            }}
                            onClick={() => handleClickCourse(course)}
                        >
                            <Typography sx={CourseTitleSx}>{course.title}</Typography>
                            <Typography sx={CourseDetailSx}>Description: {course.description}</Typography>
                            <Typography sx={CourseDetailSx}>Domain of interest: {course.domainOfInterest}</Typography>
                            <Typography sx={CourseDetailSx}>Period: {dayjs(course.startDate).format("MM/DD/YYYY")} – {dayjs(course.endDate).format("MM/DD/YYYY")}</Typography>
                            <Typography sx={CourseDetailSx}>Sessions number: {course.sessionsNumber}</Typography>
                            <Typography sx={CourseDetailSx}>Price: {course.price}</Typography>
                            <Typography sx={CourseDetailSx}>Disponibility: {course.availability}</Typography>
                            <Typography sx={CourseDetailSx}>Languages: {course.languages}</Typography>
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

export default ProfessorCoursesPage;