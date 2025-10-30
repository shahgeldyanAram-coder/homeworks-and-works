import { useState } from "react";

export function UserInfo({ form, errors, onInputChange }) {
    const ageOptions = Array.from({ length: 80 }, (_, i) => 18 + i);
    return (
        <section>
            {/* First Name */}
            <div className="form-field">
                <label htmlFor="firstName">First Name</label>
                <input
                    id="firstName"
                    type="text"
                    value={form.firstName}
                    onChange={(e) => onInputChange('firstName', e.target.value)}
                    className={errors.firstName ? 'input-error' : ''}
                />
                {errors.firstName && <p className="error">First Name not entered</p>}
            </div>

            {/* Last Name */}
            <div className="form-field">
                <label htmlFor="lastName">Last Name</label>
                <input
                    id="lastName"
                    type="text"
                    value={form.lastName}
                    onChange={(e) => onInputChange('lastName', e.target.value)}
                    className={errors.lastName ? 'input-error' : ''}
                />
                {errors.lastName && <p className="error">Last Name not entered</p>}
            </div>

            {/* Age */}
            <div className="form-field">
                <label htmlFor="age">Age</label>
                <select
                    id="age"
                    value={form.age}
                    onChange={(e) => onInputChange('age', e.target.value)}
                    className={errors.age ? 'input-error' : ''}
                >
                    <option value=""></option>
                    {ageOptions?.map((age, index) => (
                        <option key={index} value={age}>{age}</option>
                    ))}
                </select>
                {errors.age && <p className="error">Age not entered</p>}
            </div>

            {/* Gender */}
            <div className="form-field">
                <label htmlFor="gender">Gender</label>
                <select
                    id="gender"
                    value={form.gender}
                    onChange={(e) => onInputChange('gender', e.target.value)}
                    className={errors.gender ? 'input-error' : ''}
                >
                    <option value=""></option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="Apache AH 64">Apache AH 64</option>
                </select>
                {errors.gender && <p className="error">Gender not entered</p>}
            </div>

            {/* Phone Number */}
            <div className="form-field">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                    id="phoneNumber"
                    type="number"
                    value={form.phoneNumber}
                    onChange={(e) => onInputChange('phoneNumber', e.target.value)}
                    className={errors.phoneNumber ? 'input-error' : ''}
                />
                {errors.phoneNumber && <p className="error">Phone number not entered</p>}
            </div>
        </section>
    );
}
