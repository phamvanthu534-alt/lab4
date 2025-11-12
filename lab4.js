
//Bài 1

function getFirstLast(array) {
    const [first] = array;
    const last = array[array.length - 1];
    return [first, last];
  }
  
  console.log(getFirstLast([1, 2, 3, 4])); 
  
  ////

  function swapElements(arr) {
    
    let newArr = [...arr];
  
    let temp = newArr[1];
    newArr[1] = newArr[3];
    newArr[3] = temp;
  
    return newArr;
  }
 
  console.log(swapElements([1, 2, 3, 4, 5])); 
  

  //bài 2


  const user = {
    id: 1,
    personalInfo: {
      name: "javascript",
      contact: {
        email: "javascript@email.com",
        phone: "123-456-7890",
      },
    },
  };
  
  function extract(user) {
    const {
      personalInfo: {
        name,
        contact: { email, phone },
      },
    } = user;
  
    return { name, email, phone };
  }
  
  console.log(extract(user));


  ///////



  function createProduct({ name, price, category = "general", inStock = true }) {
    return { name, price, category, inStock };
  }
  
  const product = createProduct({ name: "Laptop", price: 999 });
  console.log(product);
 

  //bài 3


  function delay(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
  
  delay(2000).then(() => console.log("2 seconds passed"));

  
  ////



  function fetchMultipleData(urls) {
  
    return Promise.all(urls.map((url) => fetch(url).then((res) => res.json())));
  }
  
  fetchMultipleData(["/api/user/1", "/api/user/2"]).then((users) =>
    console.log(users)
  );
  
  
  