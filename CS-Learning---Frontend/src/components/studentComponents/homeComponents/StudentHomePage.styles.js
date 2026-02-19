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
    width: "90%",
    height: "700px",
    display: "flex",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
    borderRadius: "20px",
    overflow: "hidden",
    background: "transparent",
    position: "relative"
};

export const HomepageImageStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "20px"
};

export const TitleTextSx: React.CSSProperties = {
    position: "absolute",
    width: "50%",
    textAlign: "center",
    top: "10%",
    right: "0%",
    color: "#FFFFFF",
    fontSize: "64px",
    zIndex: 2
};

export const SecondTextSx: React.CSSProperties = {
    position: "absolute",
    width: "50%",
    textAlign: "center",
    top: "42%",
    right: "0%",
    color: "#FFFFFF",
    fontSize: "24px",
    zIndex: 2
};

export const ArrowDownSx: React.CSSProperties = {
    position: "absolute",
    width: "50%",
    textAlign: "center",
    top: "47%",
    right: "0%",
    fontSize: "48px",
    color: "#FFFFFF",
    zIndex: 2
};

export const ChatbotWrapperSx: React.CSSProperties = {
    position: "absolute",
    width: "50%",
    top: "57%",
    right: "0%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    zIndex: 2
};

export const ChatbotImageStyle: React.CSSProperties = {
    height: "100px",
    width: "100px",
    borderRadius: "50%",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.5)"
};

export const CoordBoxSx: React.CSSProperties = {
    position: "absolute",
    marginTop: "15%",
    marginLeft: "24%",
    zIndex: 2,
    background: "#212329",
    color: "#FFFFFF",
    padding: "10px 15px",
    borderRadius: "10px",
    fontSize: "14px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
    width: "160px"
};