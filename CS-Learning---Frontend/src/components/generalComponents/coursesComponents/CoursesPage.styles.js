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
    width: "80%",
    height: "700px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    gap: "10%",
};

export const FilterBoxSx: React.CSSProperties = {
    height: "60px",
    width: "100%",
    background: "#21232980",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
};

export const ApplyFilterButtonSx: React.CSSProperties = {
    width: "150px",
    height: "46px",
    borderRadius: "50px",
    border: "3px solid #607AF1",
    backgroundColor: "#FFFFFF",
    color: "#607AF1",
    fontSize: "20px",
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

export const OutlinedInputSx: React.CSSProperties = {
    height: "46px",
    backgroundColor: "#FFFFFF",
    '& .MuiOutlinedInput-notchedOutline': {
        borderColor: "#607AF1",
        borderWidth: "3px"
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: "#607AF1"
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: "#607AF1"
    }
};

export const MenuItemSx: React.CSSProperties = {
    '&:hover': {
        backgroundColor: '#607AF1',
        color: 'white'
    },
    '&.Mui-selected': {
        backgroundColor: '#9747FF',
        color: 'white'
    },
    '&.Mui-selected:hover': {
        backgroundColor: '#9747FF',
        color: 'white'
    }
};

export const CoursesBoxSx: React.CSSProperties = {
    height: "100%",
    width: "100%",
    borderRadius: "15px",
    overflowY: "auto",
    display: "flex",
    flexWrap: "wrap",
    columnGap: "30px",
    rowGap: "30px",
    justifyContent: "center",
};

export const CourseCardSx: React.CSSProperties = {
    backgroundColor: "#21232980", // similar cu cel din imagine
    color: "#FFFFFF",
    width: "300px",
    height: "300px",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    cursor: "pointer",
    boxShadow: "0px 4px 4px rgba(0,0,0,0.2)",
    transition: "transform 0.2s ease",
    '&:hover': {
        transform: "scale(1.02)"
    }
};

export const CourseTitleSx: React.CSSProperties = {
    textAlign: "center",
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "10px",
    width: "100%",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
};

export const CourseDetailSx: React.CSSProperties = {
    fontSize: "13px",
    width: "100%",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
    marginBottom: "4px"
};