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
    height: "700px",
    padding: "40px",
    background: "#21232980",
    borderRadius: "15px",
    display: "flex",
    flexDirection: "column",
    overflow: "auto",
    alignItems: "center"
};

export const ButtonBoxSx: React.CSSProperties = {
    height: "60px",
    width: "100%",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mt: "2%",
};

export const SelectBoxSx: React.CSSProperties = {
    height: "60px",
    width: "100%",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "right",
    mt: "2%",
};

export const ButtonSx: React.CSSProperties = {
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

export const TitleTypoSx: React.CSSProperties = {
    color: "#000000",
    fontSize: "20px",
    textAlign: "center",
};

export const TableBoxSx: React.CSSProperties = {
    height: "400px",
    border: "3px solid",
    borderRadius: "7px",
    borderColor: "#607AF1"
};

export const TableSx: React.CSSProperties = {
    '& .MuiDataGrid-columnHeaders': {
        fontSize: "15px"
    },
    '& .MuiDataGrid-row': {
        backgroundColor: "#FFFFFF", // Default row background color
        color: "#000000", // Row text color,
        fontSize: "15px",
        '&.Mui-selected': {
            backgroundColor: "#FFFFFF", // Background color when the row is selected
            '&:hover': {
                backgroundColor: "#FFFFFF", // Keep the same color on hover when selected
            },
        }
    },
    '& .MuiDataGrid-cell': {
        borderBottom: "3px solid",
        borderLeft: "1px solid",
        borderRight: "1px solid",
        borderColor: "#607AF1" // Border color for each cell
    }
};

export const MiddleBoxSx: React.CSSProperties = {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
};

export const LeftBoxSx: React.CSSProperties = {
    width: "30%",
    backgroundColor: "#FFFFFF",
    borderRadius: "10px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "3%",
    overflowX: "auto",
};

export const RightBoxSx: React.CSSProperties = {
    width: "65%",
    background: "#FFFFFF",
    borderRadius: "10px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "3%",
};
