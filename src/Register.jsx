import { useState } from "react";
import { JobExp } from "./JobExp";
import { UserInfo } from "./UserInfo";
import { Password } from "./password";
import './css/Register.css';

export const Register = () => {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        age: '',
        gender: '',
        phoneNumber: '',
        experience: '',
        primaryFocus: '',
        certificate: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});

    const handleClick = () => {
        const newErrors = {};

        for (const key of Object.keys(form)) {
            newErrors[key] = form[key].trim() === '';
        }

        newErrors.PasswordDoesntMatch =
            form.password.trim() !== form.confirmPassword.trim();

        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(value => value === true);
        if (!hasErrors) {
            const { confirmPassword, ...formWithoutConfirm } = form;
            console.log("Registration complete:", formWithoutConfirm);
        }
    };


    const onInputChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));

        setErrors(prev => {
            const updated = { ...prev, [field]: !value.trim() };

            if (field === "password" || field === "confirmPassword") {
                updated.PasswordDoesntMatch = false;
            }

            return updated;
        });
    };

    return (
        <div>
            <h2>Registration Form</h2>

            <div id="form">
                <div className="UserInfo">
                    <UserInfo
                        form={form}
                        errors={errors}
                        onInputChange={onInputChange}
                    />
                </div>

                <div className="JobExp">
                    <JobExp
                        form={form}
                        errors={errors}
                        onInputChange={onInputChange}
                    />
                </div>

                <div className="Password">
                    <Password
                        form={form}
                        errors={errors}
                        onInputChange={onInputChange}
                    />
                </div>

                <div className="action">
                    <button id="RegisterButton" onClick={handleClick}>
                        Register
                    </button>
                </div>
            </div>
        </div>
    );
};
