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
    width: "70%",
    height: "512px",
    display: "flex",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.5)",
    borderRadius: "20px",
    overflow: "hidden",
    background: "transparent",
    marginTop: "5%"
};

export const ImageBoxSx: React.CSSProperties = {
    width: "50%",
    height: "100%"
};

export const ContactBoxSx: React.CSSProperties = {
    width: "50%",
    height: "100%",
    backgroundColor: "#FFFFFF80",
    borderRadius: "20px 0 0 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "60px",
    overflowY: "auto"
};

export const TitleTypoSx: React.CSSProperties = {
    fontSize: "36px",
    color: "#000000"
};

export const EmailImageStyle: React.CSSProperties = {
    width: "80px",
    height: "80px",
    objectFit: "contain"
};

export const PhoneImageStyle: React.CSSProperties = {
    width: "80px",
    height: "80px",
    objectFit: "contain"
};

export const ContactImageStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "contain"
};

export const ContactItemBoxSx: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: "15px 20px",
    borderRadius: "12px",
    boxShadow: "4px 4px 8px rgba(0,0,0,0.1)",
    width: "80%",
    marginTop: "30px",
    gap: "15px"
};

export const ContactTextSx: React.CSSProperties = {
    fontSize: "20px",
    color: "#000000",
    overflowX: "auto"
};