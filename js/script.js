'use strict';

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const formFields = [
    {
      input: contactForm.elements.namedItem('name'),
      requiredMessage: 'Escribe tu nombre.',
      spacesMessage: 'El nombre no puede contener únicamente espacios.'
    },
    {
      input: contactForm.elements.namedItem('email'),
      requiredMessage: 'Escribe tu correo electrónico.',
      emailMessage: 'Escribe un correo electrónico válido.'
    },
    {
      input: contactForm.elements.namedItem('subject'),
      requiredMessage: 'Escribe el asunto.',
      spacesMessage: 'El asunto no puede contener únicamente espacios.'
    },
    {
      input: contactForm.elements.namedItem('message'),
      requiredMessage: 'Escribe tu mensaje.',
      spacesMessage: 'El mensaje no puede contener únicamente espacios.'
    }
  ];

  let hasAttemptedSubmit = false;

  const formFeedback = document.createElement('p');
  formFeedback.className = 'contact__feedback';
  formFeedback.setAttribute('role', 'status');
  formFeedback.hidden = true;
  contactForm.append(formFeedback);

  // Desactiva el aviso nativo para mostrar errores junto a cada campo.
  contactForm.noValidate = true;

  formFields.forEach(function (field) {
    const errorMessageElement = document.createElement('span');

    errorMessageElement.className = 'contact__error';
    errorMessageElement.id = field.input.id + '-error';
    errorMessageElement.setAttribute('aria-live', 'polite');
    errorMessageElement.hidden = true;

    field.input.insertAdjacentElement('afterend', errorMessageElement);
    field.input.setAttribute('aria-describedby', errorMessageElement.id);
    field.errorMessageElement = errorMessageElement;
  });

  function getValidationMessage(field) {
    const input = field.input;
    const trimmedValue = input.value.trim();

    if (input.validity.valueMissing) {
      return field.requiredMessage;
    }

    if (trimmedValue === '') {
      return input.type === 'email' ? field.requiredMessage : field.spacesMessage;
    }

    if (input.type === 'email' && input.validity.typeMismatch) {
      return field.emailMessage;
    }

    return '';
  }

  function validateField(field) {
    const message = getValidationMessage(field);
    const input = field.input;

    field.errorMessageElement.textContent = message;
    field.errorMessageElement.hidden = message === '';
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  formFields.forEach(function (field) {
    field.input.addEventListener('input', function () {
      formFeedback.textContent = '';
      formFeedback.hidden = true;

      if (hasAttemptedSubmit) {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    hasAttemptedSubmit = true;
    formFeedback.textContent = '';
    formFeedback.hidden = true;

    formFields.forEach(validateField);

    const firstInvalidField = formFields.find(function (field) {
      return field.input.getAttribute('aria-invalid') === 'true';
    });

    if (firstInvalidField) {
      firstInvalidField.input.focus();
      return;
    }

    formFeedback.textContent = 'Formulario validado correctamente. Esta es una demostración académica; tu mensaje no ha sido enviado';
    formFeedback.hidden = false;
  });
}
