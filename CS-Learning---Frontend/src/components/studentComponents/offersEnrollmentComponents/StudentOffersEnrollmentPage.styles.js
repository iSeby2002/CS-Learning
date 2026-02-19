import React from 'react'

// #DEA2FB - pink
// #607AF1 - blue
// #212329 - gray
// "#21232980" - gray 50% transparent
// #9747FF - purple
// #FFFFFF - white
// ##FFFFFF80 - white 50% transparent
// #000000 - black
// #7D7D7D - light gray

export const DivStyle: React.CSSProperties = {
    height: "100vh",
    background: "linear-gradient(to top right, #DEA2FB, #607AF1)",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "40px",
    gap: "50px"
};

export const NavbarBoxSx: React.CSSProperties = {
    height: "60px",
    width: "90%",
    background: "#21232980",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
};

export const NavbarLeftSx: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "10px"
};

export const LogoTextSx: React.CSSProperties = {
    color: "white",
    fontSize: "18px",
};

export const NavbarCenterSx: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
    flex: 1, // ocupa spațiul dintre stânga și dreapta
};

export const NavLinksSx: React.CSSProperties = {
    display: "flex",
    gap: "10px"
};

export const NavButtonSx: React.CSSProperties = {
    color: "white",
    backgroundColor: "transparent",
    height: "45px",
    borderRadius: "14px",
    textTransform: "none",
    fontSize: "14px",
    '&:hover': {
        backgroundColor: "#212329"
    }
};

export const SearchBoxSx: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#212329",
    borderRadius: "14px",
    height: "45px",
    paddingLeft: "10px"
};

export const SearchInputSx: React.CSSProperties = {
    color: "white",
    width: "120px"
};

export const SearchIconButtonSx: React.CSSProperties = {
    padding: "10px",
    borderRadius: "14px",
    '&:hover': {
        backgroundColor: "#2a2b2f"
    }
};

export const SignInButtonSx: React.CSSProperties = {
    backgroundColor: "#212329",
    color: "white",
    height: "45px",
    borderRadius: "14px",
    textTransform: "none",
    padding: "0 20px",
    fontSize: "14px",
    '&:hover': {
        backgroundColor: "#2a2b2f"
    }
};

export const CenterBoxSx: React.CSSProperties = {
    width: "55%",
    height: "700px",
    display: "flex",
    overflow: "hidden"
};

export const CalendarSx: React.CSSProperties = {
    borderRadius: "6px",
    backgroundColor: "#FFFFFF",
    color: "#000000",
    height: "46px",
    '& .MuiOutlinedInput-root': {
        height: "46px",
        '& fieldset': {
            borderColor: "#607AF1",
            borderWidth: "3px"
        },
        '&:hover fieldset': {
            borderColor: "#607AF1",
            borderWidth: "3px"
        },
        '&.Mui-focused fieldset': {
            borderColor: "#607AF1",
            borderWidth: "3px"
        }
    },
    '& .MuiInputBase-input': {
        color: "#000000"
    },
    '& .MuiInputLabel-root': {
        color: "#000000"
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: "#000000"
    }
};

export const CourseBoxSx: React.CSSProperties = {
    width: "50%",
    padding: "40px",
    borderRadius: "15px 0 0 15px",
    backgroundColor: "#21232980",
    color: "#FFFFFF",
    overflowY: "auto"
};

export const FormBoxSx: React.CSSProperties = {
    width: "50%",
    padding: "40px",
    backgroundColor: "#FFFFFF",
    borderRadius: "0 15px 15px 0",
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    alignItems: "center",
    overflowY: "auto"
};

export const ButtonSx: React.CSSProperties = {
    width: "150px",
    height: "60px",
    borderRadius: "50px",
    border: "3px solid #607AF1",
    backgroundColor: "transparent",
    color: "#607AF1",
    fontSize: "32px",
    textTransform: "none", // păstrează textul exact cum e ("Sign In" nu cu caps)
    transition: "all 0.3s ease",

    '&:hover': {
        backgroundColor: "#607AF1",
        color: "#FFFFFF",
    },

    '&:active': {
        backgroundColor: "#9747FF",
        color: "#FFFFFF",
    }
};

export const ButtonBoxSx: React.CSSProperties = {
    height: "100%",
    display: "flex",
    gap: "40px",
    alignItems: "end"
};

export const TextFieldSx: React.CSSProperties = {
    width: "60%",
    height: "45px",
    '& .MuiInput-underline:before': {
        borderBottomWidth: "3px",
        borderBottomColor: "#607AF1", // Default underline color
    },
    '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
        borderBottomWidth: "3px",
        borderBottomColor: "#9747FF", // Hover underline color
    },
    '& .MuiInput-underline:after': {
        borderBottomWidth: "3px",
        borderBottomColor: "#9747FF", // Focused underline color
    },
    '& .MuiInputLabel-root': {
        color: "#000000", // Default label color
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: "#000000", // Focused label color
    }
};

export const CourseTitleTypoSx: React.CSSProperties = {
    fontSize: "36px",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: "10%"
};

export const CourseDetaileTypoSx: React.CSSProperties = {
    fontSize: "18px",
    color: "#FFFFFF",
    marginBottom: "30px"
};

export const FormTitleTypoSx: React.CSSProperties = {
    fontSize: "36px",
    color: "#000000",
    marginBottom: "10%"
};