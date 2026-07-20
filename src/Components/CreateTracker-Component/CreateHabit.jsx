import { useEffect, useState } from 'react';
import './CreateHabit.css'
import { useNavigate } from "react-router-dom";



const CreateHabit = ({ habit, setHabit }) => {
        const navigate = useNavigate();

    const [formData, setFormData] = useState({
        habitName: "",
        habitDescription: "",
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const handleChange = (s) => {
        setFormData({
            ...formData,     // (...) used to add data in the set form.
            [s.target.name]: s.target.value      // (e = event emitter) used to assign respective values to the key.
        });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.habitName) {
            newErrors.habitName = "Habit Title Is Required"
        }
        if (!formData.habitDescription) {
            newErrors.habitDescription = "Describe Your Habit";
        }
        return newErrors;
    };


     // Submit (POST API)
    const handelSubmit = async (s) => {
        s.preventDefault();
        const validationErrors = validate();
        console.log("ValidationErrors" + Object.keys(validationErrors).length);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;    // when we have errors return keyword (is very imp) will send them back to validate method, if we wont use return keyword then it will go to next step.
        }
        try {
            console.log(formData);
            console.log(habit);
            setHabit([...habit, formData]);
            setSuccess("Habit created successfully ✅");
            setErrors({});
            setFormData({ habitName: "", habitDescription: "" });

            //Navigate to User landing page
            navigate("/");
        } catch (error) {
            console.error("Error:", error);
        }
    };



    return (
        <div>
            <form className="mb-3"  onSubmit={handelSubmit}>
                <div>
                    <label class="">Habit Title</label>
                    <input type="text"
                        class="form-control"
                        placeholder="Introspection"
                        name="habitName"
                        aria-label="default input example"
                        value={formData.habitName}
                        onChange={handleChange} />
                    {errors.habitName && <p className='block1' >{errors.habitName}</p>}
                </div>
                <div>
                    <label for="exampleFormControlInput1" class="form-label">Describe it</label>
                    <input type="text" className="form-control" placeholder="to how to be better"
                        name="habitDescription"
                        aria-label="default input example"
                        value={formData.habitDescription}
                        onChange={handleChange} />
                    {errors.habitDescription && <p className='block2' >{errors.habitDescription}</p>}
                </div>
                <button type="submit" class="btn btn-info">Add Habit</button>
            </form>
        </div>
    )
};
export default CreateHabit;