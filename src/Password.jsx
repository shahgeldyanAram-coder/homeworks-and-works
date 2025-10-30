import { useState } from "react";

export function Password({ form, errors, onInputChange }) {


    return (
        <section>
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
        </section>
    );
};