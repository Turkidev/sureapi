import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function addressValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const address = control.value;
    if (!address) return null;
    
    const errors: ValidationErrors = {};
    
    if (!address.street || address.street.trim().length < 5) {
      errors['streetRequired'] = true;
    }
    
    if (!address.city || address.city.trim().length < 2) {
      errors['cityRequired'] = true;
    }
    
    if (!address.state || address.state.trim().length < 2) {
      errors['stateRequired'] = true;
    }
    
    const zipRegex = /^\d{5}(-\d{4})?$/;
    if (!zipRegex.test(address.zipCode)) {
      errors['invalidZip'] = true;
    }
    
    return Object.keys(errors).length ? errors : null;
  };
}

export function creditCardValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const cardNumber = control.value?.replace(/\s+/g, '');
    
    if (!cardNumber) return null;
    
    const isValid = validateLuhn(cardNumber);
    return isValid ? null : { invalidCreditCard: true };
  };
}

export function expiryDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) return null;
    
    const [month, year] = value.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const cardMonth = parseInt(month);
    const cardYear = parseInt(year);
    
    if (cardYear < currentYear || (cardYear === currentYear && cardMonth < currentMonth)) {
      return { expiredCard: true };
    }
    
    return null;
  };
}

export function cvvValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const cvv = control.value;
    if (!cvv) return null;
    
    const cvvRegex = /^\d{3,4}$/;
    return cvvRegex.test(cvv) ? null : { invalidCvv: true };
  };
}

export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.value;
    if (!password) return null;
    
    const errors: ValidationErrors = {};
    
    if (password.length < 8) {
      errors['minLength'] = true;
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      errors['lowercase'] = true;
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      errors['uppercase'] = true;
    }
    
    if (!/(?=.*\d)/.test(password)) {
      errors['number'] = true;
    }
    
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      errors['special'] = true;
    }
    
    return Object.keys(errors).length ? errors : null;
  };
}

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phone = control.value;
    if (!phone) return null;
    
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone) ? null : { invalidPhone: true };
  };
}

function validateLuhn(cardNumber: string): boolean {
  let sum = 0;
  let isEven = false;
  
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber.charAt(i));
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
} 