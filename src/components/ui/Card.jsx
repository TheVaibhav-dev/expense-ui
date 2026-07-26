function Card({ children }) {

    return (

        <div
            className="
            bg-white/70
            backdrop-blur-xl
            rounded-3xl
            shadow-2xl
            p-10
            w-full
            max-w-md
        "
        >
            {children}
        </div>

    );

}

export default Card;