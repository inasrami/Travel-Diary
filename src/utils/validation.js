const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Email is not valid';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  }

  return errors;
}

export function validateRegister(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Email is not valid';
  }

  // password has more than one rule
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (!/\d/.test(values.password)) {
    errors.password = 'Password must contain at least one number';
  }

  if (!values.rePassword) {
    errors.rePassword = 'Please repeat your password';
  } else if (values.rePassword !== values.password) {
    errors.rePassword = 'Passwords do not match';
  }

  return errors;
}

export function validateTrip(values) {
  const errors = {};

  // title has multiple rules
  if (!values.title.trim()) {
    errors.title = 'Title is required';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters';
  } else if (values.title.trim().length > 40) {
    errors.title = 'Title must be max 40 characters';
  }

  if (!values.place.trim()) {
    errors.place = 'Place is required';
  }

  if (values.description.length > 300) {
    errors.description = 'Description must be max 300 characters';
  }

  if (values.date > new Date()) {
    errors.date = 'Date cannot be in the future';
  }

  if (values.rating < 1 || values.rating > 5) {
    errors.rating = 'Rating must be between 1 and 5';
  }

  return errors;
}
