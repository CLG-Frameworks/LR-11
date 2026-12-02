import {useForm} from "react-hook-form";
import ErrorMessage from "./components/ErrorMessage.jsx";


export default function App() {

    const {
        register,
        reset,
        formState: { errors },
        handleSubmit,
    } = useForm({
        mode: "onSubmit",
        reValidateMode: "onSubmit",
    });

    const onSubmit = (data) => {
        console.log(JSON.stringify(data));
        reset({
            login: "",
            firstName: "Пам’ятай",
            lastName: "Про курсову роботу",
        });
    };

    return (
        <div className="App">
            <h1>
                React Hook Form for IPZ
            </h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>
                    Login:
                    <input {
                               ...register(
                                   "login",
                                   {
                                       required: { value: true, message: "Поле обов'язкове для заповнення!" },
                                       pattern: { value: /^[A-Za-z0-9_]+$/, message: "Логін має містити лише латинські літери" }
                                   }) }
                    />
                </label>
                <ErrorMessage error={errors.login} />

                <label>
                    First Name:
                    <input {
                        ...register(
                            "firstName",
                            {
                                required: { value: true, message: "Поле обов'язкове для заповнення!" },
                                minLength: { value: 5, message: "Мінімальне значення 5" }
                            }) }
                    />
                </label>
                <ErrorMessage error={errors.firstName} />

                <label>
                    Last Name:
                    <input {
                               ...register(
                                   "lastName",
                                   {
                                       required: { value: true, message: "Поле обов'язкове для заповнення!" },
                                       minLength: { value: 5, message: "Мінімальне значення 5" },
                                       maxLength: { value: 25, message: "Максимальне значення 25" }
                                   }) }
                    />
                </label>

                <ErrorMessage error={errors.lastName} />

                <input type="submit" value="Відправити" />
            </form>
        </div>
    );
}
