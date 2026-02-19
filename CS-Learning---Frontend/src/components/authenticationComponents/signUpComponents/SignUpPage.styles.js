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
    boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
    borderRadius: "20px",
    overflow: "hidden",
    background: "transparent"
};

export const ImageBoxSx: React.CSSProperties = {
    width: "50%",
    height: "100%"
};

export const AuthImageStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "0 20px 20px 0"
};

export const AuthBoxSx: React.CSSProperties = {
    width: "50%",
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: "20px 0 0 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "60px",
    overflowY: "auto",
};

export const TitleTypoSx: React.CSSProperties = {
    fontSize: "36px",
    color: "#000000"
};

export const TextFieldSx: React.CSSProperties = {
    width: "40%",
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

export const ButtonSx: React.CSSProperties = {
    width: "190px",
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

export const BodyTypoSx: React.CSSProperties = {
    fontSize: "15px",
    color: "#212329",
    marginTop: "1%",
    cursor: "pointer",
    transition: "color 0.3s ease",
    '&:hover': {
        color: "#607AF1"
    },
    '&:active': {
        color: "#9747FF"
    }
};

export const RadioButtonSx: React.CSSProperties = {
    color: "#607AF1",
    '&.Mui-checked': {
        color: "#607AF1",
    }
};