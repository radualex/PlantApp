import classNames from 'classnames';
import Link from 'next/link';
import React from 'react';

// Components
import Button from '@/design-system/Button';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'div'> {}

const AuthCtas: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);

    return (
        <div {...props} className={classes}>
            <Button href="/signup">Create account</Button>
            <Link href="/login" className={styles.signIn}>Sign in</Link>
        </div>
    );
};

export default AuthCtas;
