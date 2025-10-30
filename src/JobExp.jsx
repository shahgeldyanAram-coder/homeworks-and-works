import { useState } from "react";


export function JobExp({ form, errors, onInputChange }) {

    const handleClick = () => {
        console.log("hello")
    };


    return (
        <section>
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


        </section>
    )
}
