import './App.css';
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";
import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignInPage from "./components/authenticationComponents/signInComponents/SignInPage";
import HomePage from "./components/generalComponents/homeComponents/HomePage";
import SignUpPage from "./components/authenticationComponents/signUpComponents/SignUpPage";
import CoursesPage from "./components/generalComponents/coursesComponents/CoursesPage";
import OffersPage from "./components/generalComponents/offersComponents/OffersPage";
import ContactPage from "./components/generalComponents/contactComponents/ContactPage";
import StudentHomePage from "./components/studentComponents/homeComponents/StudentHomePage";
import StudentCoursesPage from "./components/studentComponents/coursesComponents/StudentCoursesPage";
import StudentOffersPage from "./components/studentComponents/offersComponents/StudentOffersPage";
import StudentContactPage from "./components/studentComponents/contactComponents/StudentContactPage";
import ProfessorHomePage from "./components/professorComponents/homeComponents/ProfessorHomePage";
import ProfessorCoursesPage from "./components/professorComponents/coursesComponents/ProfessorCoursesPage";
import ProfessorOffersPage from "./components/professorComponents/offersComponents/ProfessorOffersPage";
import ProfessorContactPage from "./components/professorComponents/contactComponents/ProfessorContactPage";
import PrivateRoutes from "./commons/PrivateRoutes";
import StudentCoursesEnrollmentPage
    from "./components/studentComponents/coursesEnrollmentComponents/StudentCoursesEnrollmentPage";
import StudentOffersEnrollmentPage
    from "./components/studentComponents/offersEnrollmentComponents/StudentOffersEnrollmentPage";
import StudentChatbotPage from "./components/studentComponents/chatbotComponents/StudentChatbotPage";
import ProfessorCoursesCreatePage
    from "./components/professorComponents/coursesCreateComponents/ProfessorCoursesCreatePage";
import ProfessorCoursesUpdatePage
    from "./components/professorComponents/coursesUpdateComponents/ProfessorCoursesUpdatePage";
import ProfessorOffersCreatePage
    from "./components/professorComponents/offersCreateComponents/ProfessorOffersCreatePage";
import ProfessorOffersUpdatePage
    from "./components/professorComponents/offersUpdateComponents/ProfessorOffersUpdatePage";
import ProfessorEnrollmentsPage from "./components/professorComponents/enrollmentsComponents/ProfessorEnrollmentsPage";
import ProfessorStatisticsPage from "./components/professorComponents/statisticsComponents/ProfessorStatisticsPage";
import CoursesDetailsPage from "./components/generalComponents/coursesDetalisComponents/CoursesDetailsPage";
import OffersDetailsPage from "./components/generalComponents/offersDetalisComponents/OffersDetailsPage";

const theme = createTheme({
    typography: {
        fontFamily: "'Outfit', sans-serif"
    }
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <div className="App">
                <CssBaseline/>
                <Router>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/courses" element={<CoursesPage />} />
                        <Route path="/courses/details" element={<CoursesDetailsPage />} />
                        <Route path="/offers" element={<OffersPage />} />
                        <Route path="/offers/details" element={<OffersDetailsPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/signin" element={<SignInPage />} />
                        <Route path="/signup" element={<SignUpPage />} />
                        <Route element={<PrivateRoutes />}>
                            <Route path="/student" element={<StudentHomePage />} exact/>
                            <Route path="/student/courses" element={<StudentCoursesPage />} exact/>
                            <Route path="/student/courses/enrollment" element={<StudentCoursesEnrollmentPage />} exact/>
                            <Route path="/student/offers" element={<StudentOffersPage />} exact/>
                            <Route path="/student/offers/enrollment" element={<StudentOffersEnrollmentPage />} exact/>
                            <Route path="/student/contact" element={<StudentContactPage />} exact/>
                            <Route path="/student/chatbot" element={<StudentChatbotPage />} exact/>
                            <Route path="/professor" element={<ProfessorHomePage />} exact/>
                            <Route path="/professor/courses" element={<ProfessorCoursesPage />} exact/>
                            <Route path="/professor/courses/create" element={<ProfessorCoursesCreatePage />} exact/>
                            <Route path="/professor/courses/update" element={<ProfessorCoursesUpdatePage />} exact/>
                            <Route path="/professor/offers" element={<ProfessorOffersPage />} exact/>
                            <Route path="/professor/offers/create" element={<ProfessorOffersCreatePage />} exact/>
                            <Route path="/professor/offers/update" element={<ProfessorOffersUpdatePage />} exact/>
                            <Route path="/professor/contact" element={<ProfessorContactPage />} exact/>
                            <Route path="/professor/enrollments" element={<ProfessorEnrollmentsPage />} exact/>
                            <Route path="/professor/statistics" element={<ProfessorStatisticsPage />} exact/>
                        </Route>
                    </Routes>
                </Router>
            </div>
        </ThemeProvider>
    );
}

export default App;
