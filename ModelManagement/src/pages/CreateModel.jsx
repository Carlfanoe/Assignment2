import { apiFetch } from "../api/client.js";
import { useState } from "react";

export function CreateModel() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");
    const [phoneNo, setPhoneNo] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [zip, setZip] = useState("");
    const [nationality, setNationality] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [height, setHeight] = useState("");
    const [shoeSize, setShoeSize] = useState("");
    const [hairColor, setHairColor] = useState("");
    const [eyeColor, setEyeColor] = useState("");
    const [comments, setComments] = useState("");


    async function handleSubmit(event) {
        event.preventDefault();

        try {

            await apiFetch("/api/Models", {
                method: "POST",
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    password,
                    phoneNo,
                    city,
                    country,
                    zip,
                    nationality,
                    birthDate,
                    height,
                    shoeSize,
                    hairColor,
                    eyeColor,
                    comments
                }),
            });

            console.log("Model created");

        } catch (err) {

        }
    }

    return (
        <main>
            <h1>Create Model</h1>

            <form onSubmit={handleSubmit}>
                <label>
                    First Name
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </label>

                <label>
                    Last Name
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>

                <label>
                    Phone
                    <input
                        value={phoneNo}
                        onChange={(e) => setPhoneNo(e.target.value)}
                    />
                </label>

                <label>
                    City
                    <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </label>

                <label>
                    Country
                    <input
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    />
                </label>
                <label>
                    Zip
                    <input
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                    />
                </label>

                <label>
                    Nationality
                    <input
                        value={nationality}
                        onChange={(e) => setNationality(e.target.value)}
                    />
                </label>

                <label>
                    Birth Date
                    <input
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                    />
                </label>

                <label>
                    Height
                    <input
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                    />
                </label>

                <label>
                    Shoe Size
                    <input
                        value={shoeSize}
                        onChange={(e) => setShoeSize(e.target.value)}
                    />
                </label>

                <label>
                    Hair Color
                    <input
                        value={hairColor}
                        onChange={(e) => setHairColor(e.target.value)}
                    />
                </label>

                <label>
                    Eye Color
                    <input
                        value={eyeColor}
                        onChange={(e) => setEyeColor(e.target.value)}
                    />
                </label>

                <label>
                    Comments
                    <input
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                    />
                </label>

                <button type="submit">
                    Create Model
                </button>
            </form>
        </main>
    );
}