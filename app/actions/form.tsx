
type formState = {
  name: string;
  email: string;
  message: string;
};

const form = async( prevState : formState,formData: formState) : Promise<formState> => {

    const newState = {
        ...prevState,
        ...formData
    };
    return newState;
    const name ,email,message = formData;
    console.log(name,email,message);

}