import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [inputData, setInputData] = useState({
    fname: "",
    lname: "",
    Email: "",
    Phone: ""

  });
  const [savedData, setSavedData] = useState([]);


  const [isEditing, setIsEditing] = useState(false);


  const [editIndex, setEditIndex] = useState();



  const handleInputChange = (e) => {
    // console.log(e.target.value)
    const name = e.target.name;
    const value = e.target.value;
    setInputData({ ...inputData, [name]: value })
  };

  const handleSubmit = () => {
    if (isEditing) {

      const tempArray = savedData.map((data, index) => {
        return index === editIndex ? inputData : data
      })

      setSavedData(tempArray);
      setIsEditing(false);
      setEditIndex();


    } else {

      setSavedData([...savedData, inputData]);
      console.log(inputData)
    }


    setInputData({
      fname: "",
      lname: "",
      Email: "",
      Phone: ""

    }
 )
};
  const handleDelete = (index) => {
    console.log(index);
    const tempArray = [...savedData];
    tempArray.splice(index, 1);
    setSavedData(tempArray)
  };
  const handleEdit = (index) => {
    setIsEditing(true);
    setEditIndex(index);
    setInputData(savedData[index])
  }

  return (
    <div className="container mt-4">
      <div className="row">

        {/*Form*/}
        <div className='col-6'>
          <div className="mb-3">
            <input
              type="text"
              placeholder="FirstName"
              value={inputData.fname}
              name="fname"
              className="form-control mb-2"
              onChange={handleInputChange}>
            </input>
          </div>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Last Name"
              value={inputData.lname}
              name="lname"
              className="form-control mb-2"
              onChange={handleInputChange}></input>
          </div>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Email"
              value={inputData.Email}
              name="Email"
              className="form-control mb-2"
              onChange={handleInputChange}></input>
          </div>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Phone"
              value={inputData.Phone}
              name="Phone"
              className="form-control mb-2"
              onChange={handleInputChange}></input>
          </div>
          <button type="Submit"
            className="btn btn-primary"
            onClick={handleSubmit}> Submit</button>
        </div>



        {/*Table*/}
        <div className='col-6'>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">S.NO</th>
                <th scope="col">First</th>
                <th scope="col">Last</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>

              </tr>
            </thead>
            <tbody>
              {savedData.map((data, index) => {
                return (
                  <tr key={index}>
                    <th>{index + 1}</th>
                    <td>{data.fname}</td>
                    <td>{data.lname}</td>
                    <td>{data.Email}</td>
                    <td>{data.Phone}</td>


                    <td><button type="Submit" className="btn btn-primary" onClick={() => handleEdit(index)} > Edit</button>
                    </td>

                    <td><button type="Submit" className="btn btn-danger" onClick={() => handleDelete(index)} > Delete</button>
                    </td>
                  </tr>
                )
              })}


            </tbody>
          </table>
        </div>
      </div>

    </div>

  )
}

export default App;
