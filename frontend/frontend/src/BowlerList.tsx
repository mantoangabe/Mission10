import { useState, useEffect } from "react";
import {type bowler} from "./types/bowler";

function BowlerList() {
    const [bowlers, setBowlers] = useState<bowler[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBowlers = async () => {
            try {
                const response = await fetch("https://localhost:5000/api/Bowler");
                
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const data = await response.json();
                setBowlers(data);
            } catch (error) {
                console.error("Error fetching bowlers:", error);
                setError(error instanceof Error ? error.message : "Unable to load bowlers");
            } finally {
                setLoading(false);
            }
        };

        fetchBowlers();
    }, []);

    return(
<>
    <h1>Bowler List</h1>
    {loading && <p>Loading bowlers...</p>}
    {error && <p>{error}</p>}
    <table align = "center">
        <thead>
            <tr>
                <th>First Name</th>
                <th>Middle Initial</th>
                <th>Last Name</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Zip</th>
                <th>Phone Number</th>
                <th>Team</th>
            </tr>
        </thead>
        <tbody>
            {bowlers.map((bowler) => (
                <tr key={bowler.bowlerId}>
                    <td>{bowler.bowlerFirstName}</td>
                    <td>{bowler.bowlerMiddleInit}</td>
                    <td>{bowler.bowlerLastName}</td>
                    <td>{bowler.bowlerAddress}</td>
                    <td>{bowler.bowlerCity}</td>
                    <td>{bowler.bowlerState}</td>
                    <td>{bowler.bowlerZip}</td>
                    <td>{bowler.bowlerPhoneNumber}</td>
                    <td>{bowler.teamName ?? bowler.teamId}</td>
                </tr>
            ))}
        </tbody>
    </table>
</>
    );
}

export default BowlerList;
