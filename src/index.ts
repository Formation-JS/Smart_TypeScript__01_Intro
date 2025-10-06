async function sayHello(firstname: string, lastname: string) {
  await (new Promise(resolve => setTimeout(resolve, 2_000)));
  return `Bonjour ${firstname} ${lastname}` ; 
}

sayHello('Zaza', 'Vanderquack');
