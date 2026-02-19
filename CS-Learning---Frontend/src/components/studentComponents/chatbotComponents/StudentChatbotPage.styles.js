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
    width: "50%",
    height: "700px",
    display: "flex",
    flexDirection: "column",
    borderRadius: "20px",
    overflow: "hidden",
    background: "#21232980",
};

export const TextFieldSx: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    padding: "8px 14px",
    borderRadius: "6px",
    border: "3px solid #607AF1",
    flex: 1,
    fontSize: "16px"
};

export const ButtonSx: React.CSSProperties = {
    width: "150px",
    height: "60px",
    borderRadius: "50px",
    border: "3px solid #607AF1",
    backgroundColor: "#FFFFFF",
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

export const ChatBoxSx: React.CSSProperties = {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px"
};

export const MessageSx: React.CSSProperties = {
    backgroundColor: "#FFFFFF",
    color: "#000000",
    padding: "10px 14px",
    borderRadius: "8px",
    maxWidth: "60%",
};

export const UpperBoxSx: React.CSSProperties = {
    width: "50%",
    marginBottom: "-40px",
};

export const LowerBoxSx: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 20px",
    backgroundColor: "#21232980",
    borderTop: "3px solid #607AF1"
};

export const LoadingBoxSx: React.CSSProperties = {
    alignSelf: "flex-start",
    border: "3px solid #9747FF",
    fontStyle: "italic",
    color: "#9747FF",
    display: "flex",
    alignItems: "center",
    gap: "5px"
}