import { useEffect, useState } from "react";

const useDebounce = (value, delay) => {

    const [debouncedValue, setDebouncedvalue] = useState(value)

    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedvalue(value)

        }, delay);

        return () => clearTimeout(timer)


    }, [value, delay])

    return debouncedValue


}
export default useDebounce