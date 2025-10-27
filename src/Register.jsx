import { useState } from "react";
import './Register.css';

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

    const [errors, setErrors] = useState(false);

    const handleClick = () => {
        const newErrors = {
            firstName: form.firstName.trim() === '',
            lastName: form.lastName.trim() === '',
            age: form.age.trim() === '',
            gender: form.gender.trim() === '',
            phoneNumber: form.phoneNumber.trim() === '',
            experience: form.experience.trim() === '',
            primaryFocus: form.primaryFocus.trim() === '',
            certificate: form.certificate.trim() === '',
            password: form.password.trim() === '',
            confirmPassword: form.confirmPassword.trim() === '',
            PasswordDoesntMatch: form.confirmPassword.trim() !== form.password.trim()

        };

        setErrors(newErrors);

        if (!newErrors.firstName &&
            !newErrors.lastName &&
            !newErrors.age &&
            !newErrors.gender &&
            !newErrors.phoneNumber &&
            !newErrors.experience &&
            !newErrors.primaryFocus &&
            !newErrors.certificate &&
            !newErrors.password &&
            !newErrors.confirmPassword &&
            !newErrors.PasswordDoesntMatch) {
            const { confirmPassword, ...formWithoutConfirm } = form;
            console.log(formWithoutConfirm);
        }
    };
    const onInputChange = (any, value) => {
        setForm({
            ...form, [any]: value
        })
    };

    const ageOptions = Array.from({ length: 80 }, (_, i) => 18 + i);

    return (
        <div>
            <h2>Registration Form</h2>

            <div id='form'>
                {/** First Name */}
                <div className="form-field">
                    <label htmlFor="firstName">First Name </label>
                    <input id="firstName" type="text" value={form.firstName} onChange={(e) => onInputChange('firstName', e.target.value)}
                        className={errors.firstName ? 'input-error' : ''}
                    />
                    {errors.firstName && <p className="error"> First Name not entered </p>}
                </div>

                {/** Last Name */}
                <div className="form-field">
                    <label htmlFor="lastName">Last Name </label>
                    <input type="text" value={form.lastName} onChange={(e) => onInputChange('lastName', e.target.value)}
                        className={errors.lastName ? 'input-error' : ''}
                    />
                    {errors.lastName && <p className="error"> Last Name not entered </p>}
                </div>

                {/** Age */}
                <div className="form-field">
                    <label htmlFor="age"> Age </label>
                    <select name="age" id="age" value={form.age}
                        onChange={(e) => onInputChange('age', e.target.value)}
                        className={errors.age ? 'input-error' : ''}
                    >
                        <option></option>
                        {ageOptions.map((age, index) => (<option value={age} key={index}>{age}</option>))}
                    </select>
                    {errors.age && <p className="error"> age not entered </p>}
                </div>

                {/** Gender */}
                <div className="form-field">
                    <label htmlFor="gender">Gender </label>
                    <select name="gender" id="gender" value={form.gender}
                        onChange={(e) => onInputChange('gender', e.target.value)}>
                        className={errors.age ? 'input-error' : ''}
                        <option></option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="Apache AH 64">Apache AH 64</option>
                    </select>
                    {errors.gender && <p className="error">Gender not entered</p>}
                </div>

                {/** Phone Number */}
                <div className="form-field">
                    <label htmlFor="phoneNumber">Phone Number </label>
                    <input name='phoneNumber' type="number"
                        value={form.phoneNumber}
                        onChange={(e) => onInputChange('phoneNumber', e.target.value)}
                        className={errors.phoneNumber ? 'input-error' : ''}
                    />
                    {errors.phoneNumber && <p className="error"> Phone number not entered </p>}
                </div>

                {/** Experience */}
                <div className="form-field">
                    <label htmlFor="experience">Experience years </label>
                    <input name='experience' type="number"
                        value={form.experience}
                        onChange={(e) => onInputChange('experience', e.target.value)}
                        className={errors.experience ? 'input-error' : ''}
                    />
                    {errors.experience && <p className="error"> Experience years not entered </p>}
                </div>

                {/** Primary Focus */}
                <div className="form-field">
                    <label htmlFor="primaryFocus">Primary Focus </label>
                    <select name="primaryFocus" id="primaryFocus" value={form.primaryFocus}
                        onChange={(e) => onInputChange('primaryFocus', e.target.value)}
                        className={errors.primaryFocus ? 'input-error' : ''}>
                        <option></option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="Apache AH 64">Apache AH 64</option>
                    </select>
                    {errors.primaryFocus && <p className="error"> Primary focus not entered </p>}
                </div>

                {/** Certificate */}
                <div className="form-field">
                    <label htmlFor="certificate">Certificate </label>
                    <input name='certificate' type="text"
                        value={form.certificate}
                        onChange={(e) => onInputChange('certificate', e.target.value)}
                        className={errors.certificate ? 'input-error' : ''}
                    />
                    {errors.certificate && <p className="error"> Certificate not entered </p>}
                </div>

                {/** Password */}
                <div className="form-field">
                    <label htmlFor="password">Password </label>
                    <input name='password' type="password"
                        value={form.password}
                        onChange={(e) => onInputChange('password', e.target.value)}
                        className={errors.password ? 'input-error' : ''}
                    />
                    {errors.password && <p className="error"> Password not entered </p>}
                </div>

                {/** Confirm Passord */}
                <div className="form-field">
                    <label htmlFor="confirmPassword">Confirm Password </label>
                    <input name='confirmPassword' type="password"
                        value={form.confirmPassword}
                        onChange={(e) => onInputChange('confirmPassword', e.target.value)}
                        className={errors.confirmPassword ? 'input-error' : ''}
                    />
                    {errors.confirmPassword && <p className="error"> Password not entered</p>}
                    {errors.PasswordDoesntMatch && <p className="error"> Password doesn't match</p>}
                </div>


                <div className="action">
                    <button id="RegisterButton" onClick={handleClick}>Register</button>
                </div>
            </div>
        </div >
    );
};