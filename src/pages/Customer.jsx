import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  FormLabel,
  RadioGroup,
  Radio,
  Typography,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Alert,
  FormControl,
  CssBaseline,
  Stack,
} from "@mui/material";
import MuiCard from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import { PersonAdd, Email, Home, Badge } from "@mui/icons-material";
import AppTheme from "../shared-theme/AppTheme";
import ColorModeSelect from "../shared-theme/ColorModeSelect";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: "auto",
  [theme.breakpoints.up("sm")]: {
    maxWidth: "900px",
  },
  boxShadow:
    "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  ...theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
  minHeight: "100vh",
  height: "100%", // Ensure full height coverage
  padding: theme.spacing(2),
  overflow: "auto",
  position: "relative", // Add for proper background positioning
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(4),
  },
  "&::before": {
    content: '""',
    display: "block",
    position: "fixed", // Change to fixed for full coverage
    zIndex: -1,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
    backgroundImage:
      "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover", // Ensure background covers full area
    ...theme.applyStyles("dark", {
      backgroundImage:
        "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
    }),
  },
}));

const CustomerRegistration = (props) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    nic: "",
    address: "",
    postalCode: "",
    city: "",
    country: "",
    newsletter: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [activeStep, setActiveStep] = useState(0);

  const steps = ["Personal Info", "Contact Details", "Address", "Preferences"];

  const handleInputChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    return digits.length === 10;
  };

  const validateNIC = (nic) => {
    const oldFormat = /^[0-9]{9}[Vv]$/;
    const newFormat = /^[0-9]{12}$/;
    return oldFormat.test(nic) || newFormat.test(nic);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Please enter a valid email address";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!validatePhone(formData.phone))
      newErrors.phone = "Please enter a valid 10-digit phone number";
    if (!formData.nic.trim()) newErrors.nic = "NIC is required";
    else if (!validateNIC(formData.nic))
      newErrors.nic =
        "Please enter a valid NIC (e.g., 200036202954 or 748080929V)";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.postalCode.trim())
      newErrors.postalCode = "Postal code is required";
    if (!formData.terms)
      newErrors.terms = "You must agree to the terms and conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      // Show confirmation dialog
      Swal.fire({
        title: "Confirm Registration",
        html: `
          <div style="text-align: left; margin: 20px 0;">
            <p><strong>Please confirm the customer details:</strong></p>
            <p><strong>Name:</strong> ${formData.firstName} ${
          formData.lastName
        }</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Phone:</strong> ${formData.phone}</p>
            <p><strong>NIC:</strong> ${formData.nic}</p>
            <p><strong>Address:</strong> ${formData.address}</p>
            ${
              formData.city
                ? `<p><strong>City:</strong> ${formData.city}</p>`
                : ""
            }
            <p><strong>Postal Code:</strong> ${formData.postalCode}</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#1976d2",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Register Customer",
        cancelButtonText: "Cancel",
        reverseButtons: true,
        focusConfirm: false,
        customClass: {
          popup: "swal-popup-custom",
        },
      }).then((result) => {
        if (result.isConfirmed) {
          // Simulate API call with loading
          Swal.fire({
            title: "Processing...",
            text: "Registering customer, please wait.",
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton: false,
            didOpen: () => {
              Swal.showLoading();
            },
          });

          // Simulate API delay
          setTimeout(() => {
            Swal.fire({
              title: "Success!",
              text: "Customer has been registered successfully.",
              icon: "success",
              confirmButtonColor: "#1976d2",
              timer: 3000,
              timerProgressBar: true,
            }).then(() => {
              // Reset form after successful registration
              setFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                nic: "",
                address: "",
                postalCode: "",
                city: "",
                country: "",
                newsletter: "",
                terms: false,
              });
              setActiveStep(0);
            });

            console.log("Form submitted:", formData);
          }, 2000);
        }
      });
    } else {
      // Show error alert
      Swal.fire({
        title: "Validation Error",
        text: "Please fill in all required fields correctly.",
        icon: "error",
        confirmButtonColor: "#d33",
        timer: 4000,
        timerProgressBar: true,
      });
    }
  };

  const countries = [
    { value: "LK", label: "Sri Lanka" },
    { value: "US", label: "United States" },
    { value: "CA", label: "Canada" },
    { value: "MX", label: "Mexico" },
  ];

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <SignUpContainer direction="column" justifyContent="space-between">
        <ColorModeSelect
          sx={{ position: "fixed", top: "1rem", right: "1rem" }}
        />
        <Card variant="outlined">
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <PersonAdd sx={{ fontSize: 48, color: "primary.main", mb: 1 }} />
            <Typography
              component="h1"
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "text.primary",
                mb: 1,
                fontSize: "clamp(1.8rem, 8vw, 2.15rem)",
              }}
            >
              Customer Registration
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Please fill out the form below to add a new customer to our CRM
              system
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Progress Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              gap: 3,
            }}
          >
            {/* Personal Information */}
            <Box>
              <Typography
                variant="h6"
                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <PersonAdd /> Personal Information
              </Typography>
              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <FormControl fullWidth>
                  <FormLabel htmlFor="firstName">First Name</FormLabel>
                  <TextField
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name"
                    autoComplete="given-name"
                    required
                    fullWidth
                    variant="outlined"
                    color={errors.firstName ? "error" : "primary"}
                    value={formData.firstName}
                    onChange={handleInputChange("firstName")}
                  />
                </FormControl>

                <FormControl fullWidth>
                  <FormLabel htmlFor="lastName">Last Name</FormLabel>
                  <TextField
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your last name"
                    autoComplete="family-name"
                    required
                    fullWidth
                    variant="outlined"
                    color={errors.lastName ? "error" : "primary"}
                    value={formData.lastName}
                    onChange={handleInputChange("lastName")}
                  />
                </FormControl>
              </Box>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <FormLabel htmlFor="nic">
                  National Identity Card (NIC)
                </FormLabel>
                <TextField
                  error={!!errors.nic}
                  helperText={
                    errors.nic ||
                    "Enter old format (748080929V) or new format (200036202954)"
                  }
                  id="nic"
                  name="nic"
                  placeholder="200036202954 or 748080929V"
                  required
                  fullWidth
                  variant="outlined"
                  color={errors.nic ? "error" : "primary"}
                  value={formData.nic}
                  onChange={handleInputChange("nic")}
                  InputProps={{
                    startAdornment: (
                      <Badge sx={{ mr: 1, color: "action.active" }} />
                    ),
                  }}
                />
              </FormControl>
            </Box>

            {/* Contact Information */}
            <Box>
              <Typography
                variant="h6"
                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <Email /> Contact Information
              </Typography>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <FormLabel htmlFor="email">Email Address</FormLabel>
                <TextField
                  error={!!errors.email}
                  helperText={errors.email || "We'll never share your email"}
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  required
                  fullWidth
                  variant="outlined"
                  color={errors.email ? "error" : "primary"}
                  value={formData.email}
                  onChange={handleInputChange("email")}
                />
              </FormControl>

              <FormControl fullWidth>
                <FormLabel htmlFor="phone">Phone Number</FormLabel>
                <TextField
                  error={!!errors.phone}
                  helperText={errors.phone || "Enter 10-digit phone number"}
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="0771234567"
                  autoComplete="tel"
                  required
                  fullWidth
                  variant="outlined"
                  color={errors.phone ? "error" : "primary"}
                  value={formData.phone}
                  onChange={handleInputChange("phone")}
                />
              </FormControl>
            </Box>

            {/* Address Information */}
            <Box>
              <Typography
                variant="h6"
                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <Home /> Address Information
              </Typography>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <FormLabel htmlFor="address">Street Address</FormLabel>
                <TextField
                  error={!!errors.address}
                  helperText={errors.address}
                  id="address"
                  name="address"
                  placeholder="123 Main Street, Apt 4B"
                  autoComplete="street-address"
                  required
                  fullWidth
                  variant="outlined"
                  color={errors.address ? "error" : "primary"}
                  value={formData.address}
                  onChange={handleInputChange("address")}
                />
              </FormControl>

              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <FormControl fullWidth>
                  <FormLabel htmlFor="postalCode">Postal Code</FormLabel>
                  <TextField
                    error={!!errors.postalCode}
                    helperText={errors.postalCode}
                    id="postalCode"
                    name="postalCode"
                    placeholder="10400"
                    autoComplete="postal-code"
                    required
                    fullWidth
                    variant="outlined"
                    color={errors.postalCode ? "error" : "primary"}
                    value={formData.postalCode}
                    onChange={handleInputChange("postalCode")}
                  />
                </FormControl>

                <FormControl fullWidth>
                  <FormLabel htmlFor="city">City</FormLabel>
                  <TextField
                    id="city"
                    name="city"
                    placeholder="Colombo"
                    autoComplete="address-level2"
                    fullWidth
                    variant="outlined"
                    color="primary"
                    value={formData.city}
                    onChange={handleInputChange("city")}
                  />
                </FormControl>
              </Box>

              <FormControl fullWidth>
                <FormLabel htmlFor="country">Country</FormLabel>
                <TextField
                  id="country"
                  name="country"
                  select
                  fullWidth
                  variant="outlined"
                  color="primary"
                  value={formData.country}
                  onChange={handleInputChange("country")}
                >
                  {countries.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </FormControl>
            </Box>

            {/* Preferences */}
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Preferences
              </Typography>
              <FormLabel component="legend" sx={{ mb: 1 }}>
                Would you like to subscribe to our newsletter?
              </FormLabel>
              <RadioGroup
                row
                name="newsletter"
                value={formData.newsletter}
                onChange={handleInputChange("newsletter")}
                sx={{ mb: 2 }}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio />}
                  label="Yes, keep me updated"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio />}
                  label="No, thanks"
                />
              </RadioGroup>

              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.terms}
                    onChange={handleInputChange("terms")}
                    color="primary"
                  />
                }
                label="I understand and agree to the terms and conditions *"
                sx={{
                  color: errors.terms ? "error.main" : "inherit",
                  "& .MuiFormControlLabel-label": {
                    fontSize: "0.875rem",
                  },
                }}
              />
              {errors.terms && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ display: "block", mt: 1, ml: 4 }}
                >
                  {errors.terms}
                </Typography>
              )}
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                textTransform: "none",
              }}
            >
              Register Customer
            </Button>

            <Alert severity="info" sx={{ mt: 2 }}>
              All fields marked with * are required. Your information is secure
              and will only be used for CRM purposes.
            </Alert>
          </Box>
        </Card>
      </SignUpContainer>
    </AppTheme>
  );
};

export default CustomerRegistration;
