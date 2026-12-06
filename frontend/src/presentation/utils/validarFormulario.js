/**
 * Confere os campos obrigatórios (`required`) de um <form> antes de seguir.
 * Cada campo vazio mostra o próprio erro (ver TextField) e o primeiro recebe o foco.
 *
 * No onSubmit:  if (!validarFormulario(e.currentTarget)) return;
 */
export function validarFormulario(form) {
  return form ? form.checkValidity() : true;
}
