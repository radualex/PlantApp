import classNames from 'classnames';
import React from 'react';

// Constants
import { STEPS } from './constants';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'section'> {}

const Steps: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);

    return (
        <section {...props} className={classes} aria-labelledby="how-h">
            <div className={styles.container}>
                <div className={styles.head}>
                    <h2 id="how-h" className={styles.heading}>
                        <span className={styles.secNum} aria-hidden="true">02</span>
                        How it works
                    </h2>
                </div>
                <ol className={styles.steps}>
                    {STEPS.map((step) => {
                        return (
                            <li key={step.number} className={styles.step}>
                                <span className={styles.stepNum} aria-hidden="true">{step.number}</span>
                                <span className={styles.stepText}>{step.text}</span>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
};

export default Steps;
