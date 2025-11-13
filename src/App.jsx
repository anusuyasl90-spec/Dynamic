import React, { useState } from 'react';
import './index.css';

const shippingOptions = [
  { value: 'standard', label: 'Standard Shipping (3-5 days)' },
  { value: 'express', label: 'Express Shipping (1-2 days)' },
  { value: 'pickup', label: 'Local Pickup' },
];

function DynamicCheckoutForm() {
  // 1. State Management (useState)
  const [checkoutData, setCheckoutData] = useState({
    shippingMethod: 'standard', // Default value
    pickupLocation: '',
    fullName: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // General handler for all input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData(prevData => ({
      ...prevData,
      [name]: value,
    }));
    // Clear any existing error for this field on change
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: undefined,
    }));
  };

  // 2. Dynamic Validation
  const validate = () => {
    let newErrors = {};
    let isValid = true;

    // Basic Validation for Full Name
    if (!checkoutData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
      isValid = false;
    }

    // Dynamic Validation: Check pickupLocation ONLY if 'pickup' is selected
    if (checkoutData.shippingMethod === 'pickup') {
      if (!checkoutData.pickupLocation.trim()) {
        newErrors.pickupLocation = 'Pickup location is required for this method.';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  // Submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // Submission: Proceed only if validate() returns true
    if (validate()) {
      // Simulate order creation by logging the complete checkoutData
      console.log('--- Order Submitted Successfully! ---');
      console.log('Checkout Data:', checkoutData);
      setIsSubmitted(true);
      
      // Optionally reset form after submission
      // setCheckoutData({ shippingMethod: 'standard', pickupLocation: '', fullName: '' });
      // setErrors({});
    } else {
      console.log('Validation failed. Please check the form.');
      setIsSubmitted(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>🛒 Dynamic Cart Checkout</h2>
      
      {isSubmitted && (
        <div className="success-message">
          Order successful! Check console for details.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        
        {/* Full Name Field (Basic Controlled Component) */}
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={checkoutData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
          />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}
        </div>

        {/* Shipping Method (Controlled Component) */}
        <div className="form-group">
          <label htmlFor="shippingMethod">Shipping Method</label>
          <select
            id="shippingMethod"
            name="shippingMethod"
            value={checkoutData.shippingMethod}
            onChange={handleChange}
          >
            {shippingOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Conditional Field Rendering */}
        {/* Render pickupLocation ONLY if shippingMethod is 'pickup' */}
        {checkoutData.shippingMethod === 'pickup' && (
          <div className="form-group conditional-field">
            <label htmlFor="pickupLocation">Preferred Pickup Location</label>
            <input
              type="text"
              id="pickupLocation"
              name="pickupLocation"
              placeholder="e.g., Downtown Store"
              value={checkoutData.pickupLocation}
              onChange={handleChange}
              className={errors.pickupLocation ? 'input-error' : ''}
            />
            {errors.pickupLocation && <p className="error-text">{errors.pickupLocation}</p>}
          </div>
        )}

        <button type="submit" className="submit-button">Place Order</button>
      </form>

      {/* Optional: Display current state for debugging */}
      <div className="debug-info">
        <h3>Current State:</h3>
        <pre>{JSON.stringify(checkoutData, null, 2)}</pre>
      </div>
    </div>
  );
}

export default DynamicCheckoutForm;