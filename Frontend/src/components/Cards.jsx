import { useNavigation } from "react-router-dom"
import { UserContext } from "../context/userContext";
import { useContext } from "react";

// PROFILES INFO CARDS
export const ProfileInfoCard = () => {
    const navigate = useNavigation();
    const { user, clearUser} = useContext(UserContext);
}