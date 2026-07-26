function Button({
    children,
    type="button",
    onClick,
    className=""
}){

    return(

        <button

        type={type}

        onClick={onClick}

        className={`
        w-full
        rounded-xl
        bg-blue-600
        py-3
        font-semibold
        text-white
        transition-all
        duration-300
        hover:-translate-y-1
        hover:bg-blue-700
        hover:shadow-xl
        active:scale-95
        ${className}
        `}

        >

        {children}

        </button>

    )

}

export default Button;