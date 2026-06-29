import {useEffect,useState} from "react";
import axios from "axios";

function App(){

    const [rooms,setRooms] = useState([]);

    const [form,setForm] = useState({location:"", rent:"",roomType:"single",status:"available"});

    const [updateData,setUpdateData] = useState({roomId:"",city:""});

    const fetchRooms = async()=>{

        const res = await axios.get("http://localhost:4000/rooms");

        setRooms(res.data);
    };

    useEffect(()=>{
        fetchRooms();
    },[]);

    const handleChange = (e)=>{

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const addRoom = async()=>{

        await axios.post("http://localhost:4000/rooms",form);

        alert("Room Added");

        setForm({location:"",rent:"",roomType:"single",status:"available"});

        fetchRooms();
    };

    const updateLocation = async()=>{

        await axios.put(`http://localhost:4000/rooms/${updateData.roomId}`,
            {
                location:updateData.city
            }
        );

        alert("Location Updated");

        setUpdateData({roomId:"",city:""});

        fetchRooms();
    };

    return(

        <div className="container">

            <h1>Room Rental Manager</h1>

            <div className="form-section">

                <h2>Add New Room</h2>

                <input
                    type="text"
                    name="location"
                    placeholder="Enter Location"
                    value={form.location}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="rent"
                    placeholder="Enter Rent"
                    value={form.rent}
                    onChange={handleChange}
                />

                <div className="radio-group">

                    <label>Room Type:</label>

                    <input
                        type="radio"
                        name="roomType"
                        value="single"
                        checked={form.roomType==="single"}
                        onChange={handleChange}
                    />
                    Single

                    <input
                        type="radio"
                        name="roomType"
                        value="double sharing"
                        checked={form.roomType==="double sharing"}
                        onChange={handleChange}
                    />
                    Double Sharing

                    <input
                        type="radio"
                        name="roomType"
                        value="triple sharing"
                        checked={form.roomType==="triple sharing"}
                        onChange={handleChange}
                    />
                    Triple Sharing

                </div>

                <div className="radio-group">

                    <label>Status:</label>

                    <input
                        type="radio"
                        name="status"
                        value="available"
                        checked={form.status==="available"}
                        onChange={handleChange}
                    />
                    Available

                    <input
                        type="radio"
                        name="status"
                        value="not available"
                        checked={form.status==="not available"}
                        onChange={handleChange}
                    />
                    Not Available

                </div>

                <button onClick={addRoom}>
                    Add Room
                </button>

            </div>

            <div className="update-section">

                <h2>Update Location</h2>

                <input
                    type="number"
                    placeholder="Enter Room ID"
                    value={updateData.roomId}
                    onChange={(e)=>
                        setUpdateData({
                            ...updateData,
                            roomId:e.target.value
                        })
                    }
                />

                <input
                    type="text"
                    placeholder="Enter New City"
                    value={updateData.city}
                    onChange={(e)=>
                        setUpdateData({
                            ...updateData,
                            city:e.target.value
                        })
                    }
                />

                <button onClick={updateLocation}>
                    Update
                </button>

            </div>

            <div className="table-section">

                <h2>Room Listings</h2>

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Location</th>
                            <th>Type</th>
                            <th>Rent</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            rooms.map((room)=>(

                                <tr key={room.id}>

                                    <td>{room.id}</td>
                                    <td>{room.location}</td>
                                    <td>{room.type}</td>
                                    <td>{room.rent}</td>

                                    <td
                                        className={
                                            room.status==="available"
                                            ?"green"
                                            :"red"
                                        }
                                    >
                                        {room.status}
                                    </td>

                                </tr>
                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default App;